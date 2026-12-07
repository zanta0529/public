"use strict";

const BLOCK_SIZE = 8;
const STRIP_HEIGHT = 64; // 須為 BLOCK_SIZE 的倍數，確保跨條帶時 8x8 區塊完整不截斷
const C1 = (0.01 * 255) ** 2;
const C2 = (0.03 * 255) ** 2;

function isHeicFile(file) {
    if (!file) return false;
    const type = (file.type || "").toLowerCase();
    const name = (file.name || "").toLowerCase();
    return type === "image/heic" || type === "image/heif" || name.endsWith(".heic") || name.endsWith(".heif");
}

function validateDimensions(w1, h1, w2, h2) {
    if (w1 <= 0 || h1 <= 0 || w2 <= 0 || h2 <= 0) {
        return "圖片尺寸無效（寬或高為 0），無法進行分析。";
    }
    if (w1 !== w2 || h1 !== h2) {
        if (w1 === h2 && h1 === w2 && w1 !== h1) {
            return `兩張圖片的寬高恰好互換（${w1}×${h1} 與 ${w2}×${h2}），疑似旋轉方向（EXIF）不一致，請先統一方向後再比對。`;
        }
        return `兩張圖片的解析度（${w1}×${h1} 與 ${w2}×${h2}）必須完全相同，否則無法進行比對。`;
    }
    return null;
}

function createAnalysisState() {
    return {
        rgbSum: 0,
        ssimSum: 0,
        blockGray1: new Float64Array(BLOCK_SIZE * BLOCK_SIZE),
        blockGray2: new Float64Array(BLOCK_SIZE * BLOCK_SIZE),
    };
}

/**
 * 處理單一條帶（或整張圖片）的 8x8 區塊 MSSIM 與視覺預乘 RGB 誤差累加。
 * @param {Uint8ClampedArray} array1
 * @param {Uint8ClampedArray} array2
 * @param {number} width
 * @param {number} stripHeight
 * @param {ReturnType<typeof createAnalysisState>} state
 */
function processBlockStrip(array1, array2, width, stripHeight, state) {
    const { blockGray1, blockGray2 } = state;

    for (let by = 0; by < stripHeight; by += BLOCK_SIZE) {
        const bh = Math.min(BLOCK_SIZE, stripHeight - by);
        for (let bx = 0; bx < width; bx += BLOCK_SIZE) {
            const bw = Math.min(BLOCK_SIZE, width - bx);
            const n = bw * bh;
            let meanX = 0;
            let meanY = 0;
            let idx = 0;

            for (let y = 0; y < bh; y++) {
                let offset = ((by + y) * width + bx) * 4;
                for (let x = 0; x < bw; x++) {
                    let r1 = array1[offset];
                    let g1 = array1[offset + 1];
                    let b1 = array1[offset + 2];
                    const a1 = array1[offset + 3];

                    if (a1 < 255) {
                        const alpha1 = a1 / 255;
                        const invAlpha1 = 255 * (1 - alpha1);
                        r1 = r1 * alpha1 + invAlpha1;
                        g1 = g1 * alpha1 + invAlpha1;
                        b1 = b1 * alpha1 + invAlpha1;
                    }

                    let r2 = array2[offset];
                    let g2 = array2[offset + 1];
                    let b2 = array2[offset + 2];
                    const a2 = array2[offset + 3];

                    if (a2 < 255) {
                        const alpha2 = a2 / 255;
                        const invAlpha2 = 255 * (1 - alpha2);
                        r2 = r2 * alpha2 + invAlpha2;
                        g2 = g2 * alpha2 + invAlpha2;
                        b2 = b2 * alpha2 + invAlpha2;
                    }

                    const dr = r1 - r2;
                    const dg = g1 - g2;
                    const db = b1 - b2;
                    state.rgbSum += dr * dr + dg * dg + db * db;

                    const gray1 = 0.299 * r1 + 0.587 * g1 + 0.114 * b1;
                    const gray2 = 0.299 * r2 + 0.587 * g2 + 0.114 * b2;

                    blockGray1[idx] = gray1;
                    blockGray2[idx] = gray2;
                    meanX += gray1;
                    meanY += gray2;
                    idx++;
                    offset += 4;
                }
            }

            meanX /= n;
            meanY /= n;

            let varX = 0;
            let varY = 0;
            let covar = 0;
            for (let k = 0; k < n; k++) {
                const dx = blockGray1[k] - meanX;
                const dy = blockGray2[k] - meanY;
                varX += dx * dx;
                varY += dy * dy;
                covar += dx * dy;
            }
            const denom = n > 1 ? n - 1 : 1;
            varX /= denom;
            varY /= denom;
            covar /= denom;

            const blockSsim =
                ((2 * meanX * meanY + C1) * (2 * covar + C2)) /
                ((meanX * meanX + meanY * meanY + C1) * (varX + varY + C2));
            state.ssimSum += blockSsim * n;
        }
    }
}

function finalizeMetrics(state, width, height) {
    const pixels = width * height;
    const mse = state.rgbSum / (pixels * 3);
    const psnr = mse > 0 ? 20 * Math.log10(255 / Math.sqrt(mse)) : Infinity;
    const ssim = state.ssimSum / pixels;
    return { mse, psnr, ssim, width, height };
}

async function analyzeFilesInWorker(file1, file2) {
    if (typeof OffscreenCanvas === "undefined" || typeof createImageBitmap !== "function") {
        self.postMessage({ type: "fallback-required" });
        return;
    }

    let bmp1 = null;
    let bmp2 = null;
    let canvas1 = null;
    let canvas2 = null;

    try {
        try {
            [bmp1, bmp2] = await Promise.all([createImageBitmap(file1), createImageBitmap(file2)]);
        } catch {
            if (isHeicFile(file1) || isHeicFile(file2)) {
                self.postMessage({
                    type: "error",
                    message: "目前瀏覽器不支援直接解碼 HEIC/HEIF 格式，請先轉存為 JPG、PNG 或 WebP 後再分析。",
                });
                return;
            }
            self.postMessage({
                type: "error",
                message: "圖片解碼失敗，請確認檔案格式完整且未損毀。",
            });
            return;
        }

        const dimensionError = validateDimensions(bmp1.width, bmp1.height, bmp2.width, bmp2.height);
        if (dimensionError) {
            self.postMessage({ type: "error", message: dimensionError });
            return;
        }

        const width = bmp1.width;
        const height = bmp1.height;
        const stripBufferHeight = Math.min(STRIP_HEIGHT, height);

        canvas1 = new OffscreenCanvas(width, stripBufferHeight);
        canvas2 = new OffscreenCanvas(width, stripBufferHeight);
        const ctx1 = canvas1.getContext("2d", { willReadFrequently: true });
        const ctx2 = canvas2.getContext("2d", { willReadFrequently: true });

        if (!ctx1 || !ctx2) {
            self.postMessage({ type: "fallback-required" });
            return;
        }

        const state = createAnalysisState();
        let lastReportedPercent = -1;

        for (let stripY = 0; stripY < height; stripY += STRIP_HEIGHT) {
            const sh = Math.min(STRIP_HEIGHT, height - stripY);

            ctx1.clearRect(0, 0, width, sh);
            ctx2.clearRect(0, 0, width, sh);
            ctx1.drawImage(bmp1, 0, stripY, width, sh, 0, 0, width, sh);
            ctx2.drawImage(bmp2, 0, stripY, width, sh, 0, 0, width, sh);

            const data1 = ctx1.getImageData(0, 0, width, sh).data;
            const data2 = ctx2.getImageData(0, 0, width, sh).data;

            processBlockStrip(data1, data2, width, sh, state);

            const percent = Math.min(100, Math.round(((stripY + sh) / height) * 100));
            if (percent - lastReportedPercent >= 5 || percent === 100) {
                lastReportedPercent = percent;
                self.postMessage({ type: "progress", percent });
            }
        }

        const result = finalizeMetrics(state, width, height);
        self.postMessage({ type: "result", ...result });
    } finally {
        if (bmp1) bmp1.close();
        if (bmp2) bmp2.close();
        if (canvas1) {
            canvas1.width = 0;
            canvas1.height = 0;
        }
        if (canvas2) {
            canvas2.width = 0;
            canvas2.height = 0;
        }
    }
}

self.onmessage = async function (e) {
    const payload = e.data || {};

    if (payload.type === "analyze-files") {
        await analyzeFilesInWorker(payload.file1, payload.file2);
        return;
    }

    if (payload.type === "analyze-buffers") {
        const { data1, data2, width, height } = payload;
        if (!width || !height || width <= 0 || height <= 0) {
            self.postMessage({ type: "error", message: "圖片尺寸無效（寬或高為 0），無法進行分析。" });
            return;
        }
        const array1 = new Uint8ClampedArray(data1);
        const array2 = new Uint8ClampedArray(data2);
        const state = createAnalysisState();
        processBlockStrip(array1, array2, width, height, state);
        const result = finalizeMetrics(state, width, height);
        self.postMessage({ type: "result", ...result });
    }
};
