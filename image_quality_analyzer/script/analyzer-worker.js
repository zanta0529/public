"use strict";

self.onmessage = function (e) {
    const { data1, data2, width, height } = e.data;
    const array1 = new Uint8ClampedArray(data1);
    const array2 = new Uint8ClampedArray(data2);
    const pixels = width * height;

    if (pixels === 0) {
        self.postMessage({ mse: 0, psnr: Infinity, ssim: 1 });
        return;
    }

    const c1 = (0.01 * 255) ** 2;
    const c2 = (0.03 * 255) ** 2;
    const blockSize = 8;
    const blockGray1 = new Float64Array(blockSize * blockSize);
    const blockGray2 = new Float64Array(blockSize * blockSize);

    let rgbSum = 0;
    let alphaSum = 0;
    let hasAlpha = false;
    let ssimSum = 0;

    for (let by = 0; by < height; by += blockSize) {
        const bh = Math.min(blockSize, height - by);
        for (let bx = 0; bx < width; bx += blockSize) {
            const bw = Math.min(blockSize, width - bx);
            const n = bw * bh;
            let meanX = 0;
            let meanY = 0;
            let idx = 0;

            for (let y = 0; y < bh; y++) {
                let offset = ((by + y) * width + bx) * 4;
                for (let x = 0; x < bw; x++) {
                    const r1 = array1[offset];
                    const g1 = array1[offset + 1];
                    const b1 = array1[offset + 2];
                    const a1 = array1[offset + 3];

                    const r2 = array2[offset];
                    const g2 = array2[offset + 1];
                    const b2 = array2[offset + 2];
                    const a2 = array2[offset + 3];

                    const dr = r1 - r2;
                    const dg = g1 - g2;
                    const db = b1 - b2;
                    rgbSum += dr * dr + dg * dg + db * db;

                    if (a1 < 255 || a2 < 255) {
                        hasAlpha = true;
                    }
                    const da = a1 - a2;
                    alphaSum += da * da;

                    // ITU-R BT.601 灰階；含透明像素以白底預乘合成
                    let gray1 = 0.299 * r1 + 0.587 * g1 + 0.114 * b1;
                    if (a1 < 255) {
                        const alpha1 = a1 / 255;
                        gray1 = gray1 * alpha1 + 255 * (1 - alpha1);
                    }
                    let gray2 = 0.299 * r2 + 0.587 * g2 + 0.114 * b2;
                    if (a2 < 255) {
                        const alpha2 = a2 / 255;
                        gray2 = gray2 * alpha2 + 255 * (1 - alpha2);
                    }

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
                ((2 * meanX * meanY + c1) * (2 * covar + c2)) /
                ((meanX * meanX + meanY * meanY + c1) * (varX + varY + c2));
            ssimSum += blockSsim * n;
        }
    }

    const mse = hasAlpha ? (rgbSum + alphaSum) / (pixels * 4) : rgbSum / (pixels * 3);
    const psnr = mse > 0 ? 20 * Math.log10(255 / Math.sqrt(mse)) : Infinity;
    const ssim = ssimSum / pixels;

    self.postMessage({ mse, psnr, ssim });
};
