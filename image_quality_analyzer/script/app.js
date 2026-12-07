(() => {
    "use strict";

    // 狀態變數
    let originalFile = null;
    let compressedFile = null;
    const previewObjectUrls = { original: null, compressed: null };
    const fileDimensions = { original: null, compressed: null };
    let activeWorker = null;
    let analysisRequestId = 0;
    let isAnalyzing = false;
    let hasValidResult = false;
    let slotTokenCounter = 0;

    const analyzeBtn = document.getElementById("analyzeBtn");
    const errorAlert = document.getElementById("errorAlert");
    const resultsSection = document.getElementById("resultsSection");
    const uploadActions = document.getElementById("uploadActions");
    const swapBtn = document.getElementById("swapBtn");
    const clearBtn = document.getElementById("clearBtn");

    function safeGetStorage(key, fallback) {
        try {
            return localStorage.getItem(key) || fallback;
        } catch {
            return fallback;
        }
    }

    function safeSetStorage(key, value) {
        try {
            localStorage.setItem(key, value);
        } catch {
            // 隱私模式或儲存空間受限時靜默略過
        }
    }

    function formatFileSize(bytes) {
        if (bytes < 1024) {
            return `${bytes} B`;
        }
        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(2)} KB`;
        }
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    }

    function isHeicFile(file) {
        if (!file) return false;
        const type = (file.type || "").toLowerCase();
        const name = (file.name || "").toLowerCase();
        return type === "image/heic" || type === "image/heif" || name.endsWith(".heic") || name.endsWith(".heif");
    }

    function getDimensionMismatchMessage(w1, h1, w2, h2) {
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

    function showError(message) {
        errorAlert.textContent = message;
        errorAlert.hidden = false;
    }

    function clearError() {
        errorAlert.textContent = "";
        errorAlert.hidden = true;
    }

    function hideResults() {
        resultsSection.style.display = "none";
        hasValidResult = false;
    }

    function cleanupActiveWorker() {
        if (activeWorker) {
            activeWorker.terminate();
            activeWorker = null;
        }
    }

    function revokePreviewUrl(type) {
        if (previewObjectUrls[type]) {
            URL.revokeObjectURL(previewObjectUrls[type]);
            previewObjectUrls[type] = null;
        }
    }

    window.addEventListener("pagehide", () => {
        cleanupActiveWorker();
        revokePreviewUrl("original");
        revokePreviewUrl("compressed");
    });

    // 主題切換邏輯
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const currentTheme = safeGetStorage("theme", "dark"); // 預設深色
    document.documentElement.setAttribute("data-theme", currentTheme);
    updateThemeButtonIcon(currentTheme);

    themeToggleBtn.addEventListener("click", () => {
        const activeTheme = document.documentElement.getAttribute("data-theme");
        const newTheme = activeTheme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", newTheme);
        safeSetStorage("theme", newTheme);
        updateThemeButtonIcon(newTheme);
    });

    function updateThemeButtonIcon(theme) {
        const themeIcon = document.getElementById("themeIcon");
        const themeColorMeta = document.getElementById("themeColorMeta");
        if (theme === "dark") {
            // 太陽圖標 SVG (切換為深色時按鈕顯示太陽)
            themeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.364 17.636l-.707.707M16.243 16.243l.707.707M7.757 7.757l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>`;
            themeToggleBtn.setAttribute("title", "切換為淺色模式");
            themeToggleBtn.setAttribute("aria-label", "切換為淺色模式");
            if (themeColorMeta) themeColorMeta.setAttribute("content", "#1e293b");
        } else {
            // 月亮圖標 SVG (切換為淺色時按鈕顯示月亮)
            themeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>`;
            themeToggleBtn.setAttribute("title", "切換為深色模式");
            themeToggleBtn.setAttribute("aria-label", "切換為深色模式");
            if (themeColorMeta) themeColorMeta.setAttribute("content", "#f8fafc");
        }
    }

    function updateSlotBadge(type, nameId) {
        const file = type === "original" ? originalFile : compressedFile;
        const nameDisplay = document.getElementById(nameId);
        if (!file) {
            nameDisplay.textContent = "";
            return;
        }
        const dim = fileDimensions[type];
        const sizeText = formatFileSize(file.size);
        nameDisplay.textContent = dim
            ? `✓ ${file.name} (${dim.width}×${dim.height} · ${sizeText})`
            : `✓ ${file.name} (${sizeText})`;
    }

    function checkDimensionPreviewWarning() {
        const d1 = fileDimensions.original;
        const d2 = fileDimensions.compressed;
        if (d1 && d2) {
            const mismatchMsg = getDimensionMismatchMessage(d1.width, d1.height, d2.width, d2.height);
            if (mismatchMsg) {
                showError(mismatchMsg);
                return;
            }
        }
        clearError();
    }

    function renderSlot(type, zoneId, nameId) {
        const file = type === "original" ? originalFile : compressedFile;
        const zone = document.getElementById(zoneId);
        const placeholder = zone.querySelector(".upload-placeholder");
        const previewContainer = zone.querySelector(".preview-container");
        const previewImg = zone.querySelector(".preview-img");
        const token = String(++slotTokenCounter);
        previewImg.dataset.fileToken = token;

        if (!file || !previewObjectUrls[type]) {
            previewImg.removeAttribute("src");
            previewImg.onload = null;
            previewImg.onerror = null;
            placeholder.style.display = "flex";
            previewContainer.style.display = "none";
            updateSlotBadge(type, nameId);
            return;
        }

        placeholder.style.display = "none";
        previewContainer.style.display = "flex";
        updateSlotBadge(type, nameId);

        previewImg.onload = () => {
            if (previewImg.dataset.fileToken !== token) return;
            const width = previewImg.naturalWidth;
            const height = previewImg.naturalHeight;
            fileDimensions[type] = width > 0 && height > 0 ? { width, height } : null;
            updateSlotBadge(type, nameId);
            checkDimensionPreviewWarning();
        };

        previewImg.onerror = () => {
            if (previewImg.dataset.fileToken !== token) return;
            fileDimensions[type] = null;
            if (isHeicFile(file)) {
                showError("目前瀏覽器不支援直接預覽／解碼 HEIC/HEIF 格式，請先轉存為 JPG、PNG 或 WebP。");
            }
        };

        previewImg.src = previewObjectUrls[type];
    }

    function updateUploadControls() {
        const hasAny = Boolean(originalFile || compressedFile);
        const hasBoth = Boolean(originalFile && compressedFile);

        uploadActions.hidden = !hasAny;
        swapBtn.disabled = !hasBoth || isAnalyzing;
        analyzeBtn.disabled = !hasBoth || isAnalyzing;

        if (!isAnalyzing) {
            analyzeBtn.querySelector("span").textContent = hasBoth ? "開始分析品質" : "開始分析品質";
        }
    }

    // 統一處理檔案選擇與樣式/圖片預覽反饋
    function handleFileSelection(file, type, nameId, zoneId) {
        if (!file) return;

        if (isHeicFile(file)) {
            showError("目前瀏覽器不支援直接分析 HEIC/HEIF 格式，請先轉存為 JPG、PNG 或 WebP 後再上傳。");
            return;
        }

        if (file.type && !file.type.startsWith("image/")) {
            showError("請上傳圖片檔案");
            return;
        }

        clearError();
        hideResults();

        if (isAnalyzing) {
            analysisRequestId += 1;
            cleanupActiveWorker();
            isAnalyzing = false;
        }

        if (type === "original") originalFile = file;
        else compressedFile = file;

        fileDimensions[type] = null;
        revokePreviewUrl(type);
        previewObjectUrls[type] = URL.createObjectURL(file);

        renderSlot(type, zoneId, nameId);
        updateUploadControls();
    }

    // 拖曳與點擊設定
    function setupInteraction(zoneId, inputId, nameId, type) {
        const dropZone = document.getElementById(zoneId);
        const input = document.getElementById(inputId);

        input.addEventListener("change", (e) => {
            const selectedFile = e.target.files[0];
            handleFileSelection(selectedFile, type, nameId, zoneId);
            e.target.value = "";
        });

        ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ["dragenter", "dragover"].forEach((eventName) => {
            dropZone.addEventListener(eventName, () => dropZone.classList.add("drag-over"), false);
        });

        dropZone.addEventListener(
            "dragleave",
            (e) => {
                if (e.relatedTarget && dropZone.contains(e.relatedTarget)) {
                    return;
                }
                dropZone.classList.remove("drag-over");
            },
            false,
        );

        dropZone.addEventListener(
            "drop",
            (e) => {
                dropZone.classList.remove("drag-over");
                const dt = e.dataTransfer;
                const files = dt.files;
                handleFileSelection(files[0], type, nameId, zoneId);
            },
            false,
        );
    }

    // 初始化上傳框互動
    setupInteraction("dropZoneOriginal", "originalInput", "originalName", "original");
    setupInteraction("dropZoneCompressed", "compressedInput", "compressedName", "compressed");

    // 互換兩圖
    swapBtn.addEventListener("click", () => {
        if (!originalFile || !compressedFile || isAnalyzing) return;

        [originalFile, compressedFile] = [compressedFile, originalFile];
        [previewObjectUrls.original, previewObjectUrls.compressed] = [
            previewObjectUrls.compressed,
            previewObjectUrls.original,
        ];
        [fileDimensions.original, fileDimensions.compressed] = [fileDimensions.compressed, fileDimensions.original];

        hideResults();
        renderSlot("original", "dropZoneOriginal", "originalName");
        renderSlot("compressed", "dropZoneCompressed", "compressedName");
        checkDimensionPreviewWarning();
        updateUploadControls();
    });

    // 清空重設
    clearBtn.addEventListener("click", () => {
        if (isAnalyzing) {
            analysisRequestId += 1;
            cleanupActiveWorker();
            isAnalyzing = false;
        }

        originalFile = null;
        compressedFile = null;
        fileDimensions.original = null;
        fileDimensions.compressed = null;
        revokePreviewUrl("original");
        revokePreviewUrl("compressed");

        hideResults();
        clearError();
        renderSlot("original", "dropZoneOriginal", "originalName");
        renderSlot("compressed", "dropZoneCompressed", "compressedName");
        updateUploadControls();
    });

    // 分析按鈕點擊事件
    analyzeBtn.addEventListener("click", async () => {
        if (!originalFile || !compressedFile || isAnalyzing) return;

        const origSnapshot = originalFile;
        const compSnapshot = compressedFile;
        const currentRequestId = ++analysisRequestId;
        isAnalyzing = true;
        clearError();
        updateUploadControls();
        analyzeBtn.querySelector("span").textContent = "分析比對中... 0%";

        try {
            const result = await performAnalysis(origSnapshot, compSnapshot, currentRequestId, (percent) => {
                if (currentRequestId === analysisRequestId) {
                    analyzeBtn.querySelector("span").textContent = `分析比對中... ${percent}%`;
                }
            });
            if (currentRequestId !== analysisRequestId) return;

            updateUI(
                result.mse,
                result.psnr,
                result.ssim,
                result.reduction,
                result.width,
                result.height,
                origSnapshot,
                compSnapshot,
            );
            hasValidResult = true;
            resultsSection.style.display = "block";
            resultsSection.scrollIntoView({ behavior: "smooth" });
        } catch (error) {
            if (currentRequestId === analysisRequestId) {
                hideResults();
                showError(error.message || "分析圖片時發生未預期錯誤。");
            }
        } finally {
            if (currentRequestId === analysisRequestId) {
                isAnalyzing = false;
                updateUploadControls();
                analyzeBtn.querySelector("span").textContent = hasValidResult ? "重新分析" : "開始分析品質";
            }
        }
    });

    // 舊瀏覽器 Fallback 用：透過 Blob URL 載入圖片並立即釋放
    function loadImage(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const objectUrl = URL.createObjectURL(file);
            img.onload = () => {
                URL.revokeObjectURL(objectUrl);
                resolve(img);
            };
            img.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                if (isHeicFile(file)) {
                    reject(
                        new Error("目前瀏覽器不支援直接解碼 HEIC/HEIF 格式，請先轉存為 JPG、PNG 或 WebP 後再分析。"),
                    );
                    return;
                }
                reject(new Error("圖片載入失敗，請確認檔案格式正確。"));
            };
            img.src = objectUrl;
        });
    }

    function getImageData(img) {
        const width = img.naturalWidth || img.width;
        const height = img.naturalHeight || img.height;
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            throw new Error("無法取得畫布繪圖內容。");
        }
        ctx.drawImage(img, 0, 0, width, height);
        const imageData = ctx.getImageData(0, 0, width, height);
        canvas.width = 0;
        canvas.height = 0;
        return imageData;
    }

    async function runFallbackBufferAnalysis(worker, origFile, compFile, requestId) {
        const [img1, img2] = await Promise.all([loadImage(origFile), loadImage(compFile)]);
        if (requestId !== analysisRequestId) {
            throw new Error("分析已取消");
        }

        const width = img1.naturalWidth || img1.width;
        const height = img1.naturalHeight || img1.height;
        const width2 = img2.naturalWidth || img2.width;
        const height2 = img2.naturalHeight || img2.height;

        const mismatchMsg = getDimensionMismatchMessage(width, height, width2, height2);
        if (mismatchMsg) {
            throw new Error(mismatchMsg);
        }

        const data1 = getImageData(img1).data;
        const data2 = getImageData(img2).data;

        worker.postMessage({ type: "analyze-buffers", data1: data1.buffer, data2: data2.buffer, width, height }, [
            data1.buffer,
            data2.buffer,
        ]);
    }

    function performAnalysis(origFile, compFile, requestId, onProgress) {
        const reduction = origFile.size > 0 ? ((origFile.size - compFile.size) / origFile.size) * 100 : 0;

        return new Promise((resolve, reject) => {
            cleanupActiveWorker();

            const worker = new Worker("./script/analyzer-worker.js");
            activeWorker = worker;

            worker.onmessage = function (e) {
                const msg = e.data || {};

                if (msg.type === "progress") {
                    if (typeof onProgress === "function") {
                        onProgress(msg.percent);
                    }
                    return;
                }

                if (msg.type === "fallback-required") {
                    runFallbackBufferAnalysis(worker, origFile, compFile, requestId).catch((err) => {
                        cleanupActiveWorker();
                        reject(err);
                    });
                    return;
                }

                if (msg.type === "error") {
                    cleanupActiveWorker();
                    reject(new Error(msg.message || "分析計算失敗。"));
                    return;
                }

                if (msg.type === "result") {
                    cleanupActiveWorker();
                    resolve({
                        mse: msg.mse,
                        psnr: msg.psnr,
                        ssim: msg.ssim,
                        reduction,
                        width: msg.width,
                        height: msg.height,
                    });
                }
            };

            worker.onerror = function () {
                cleanupActiveWorker();
                reject(new Error("分析計算時發生 Worker 錯誤。"));
            };

            worker.postMessage({ type: "analyze-files", file1: origFile, file2: compFile });
        });
    }

    function updateUI(mse, psnr, ssim, reduction, width, height, origFile, compFile) {
        document.getElementById("mseValue").textContent = mse.toFixed(2);
        document.getElementById("psnrValue").textContent = psnr === Infinity ? "無窮大" : psnr.toFixed(2) + " dB";
        document.getElementById("ssimValue").textContent = ssim.toFixed(4);

        const savedBytes = origFile.size - compFile.size;
        const sizeStatLabel = document.getElementById("sizeStatLabel");
        const sizeReductionEl = document.getElementById("sizeReduction");
        const infoSavedLabel = document.getElementById("infoSavedLabel");
        const infoSavedEl = document.getElementById("infoSaved");

        if (savedBytes >= 0) {
            sizeStatLabel.textContent = "體積減少 Size";
            sizeReductionEl.textContent = `${reduction.toFixed(2)}%`;
            infoSavedLabel.textContent = "省下空間 (Space Saved)";
            infoSavedEl.textContent = formatFileSize(savedBytes);
            infoSavedEl.style.color = "var(--success)";
        } else {
            sizeStatLabel.textContent = "體積增加 Size";
            sizeReductionEl.textContent = `+${Math.abs(reduction).toFixed(2)}%`;
            infoSavedLabel.textContent = "體積增加 (Size Increased)";
            infoSavedEl.textContent = `+${formatFileSize(Math.abs(savedBytes))}`;
            infoSavedEl.style.color = "var(--warning)";
        }

        document.getElementById("imgDimensions").textContent = `${width} × ${height} px`;
        document.getElementById("infoOrigSize").textContent = formatFileSize(origFile.size);
        document.getElementById("infoCompSize").textContent = formatFileSize(compFile.size);

        const ratingCard = document.getElementById("ratingCard");
        const ratingValue = document.getElementById("ratingValue");
        let qualityText = "",
            suggestionHTML = "";

        // 以高相容性、防空白方塊的 SVG 圖示作為結論前綴
        const successSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        const warningSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--warning); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path></svg>`;
        const dangerSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--danger); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

        if (mse === 0 && origFile.size === compFile.size) {
            qualityText = "優秀 (完全相同)";
            ratingCard.setAttribute("data-quality", "excellent");
            suggestionHTML = `<div style="display: flex; align-items: flex-start; gap: 0.25rem;">${successSvg}<span><b>兩張圖片的像素內容與檔案大小完全一致</b>，請確認是否選到同一張圖片，或是該壓縮為完全無損且未改變位元資料。</span></div>`;
        } else if (psnr >= 40 && ssim >= 0.98) {
            qualityText = "優秀 (Excellent)";
            ratingCard.setAttribute("data-quality", "excellent");
            suggestionHTML = `<div style="display: flex; align-items: flex-start; gap: 0.25rem;">${successSvg}<span><b>畫質達到極致「視覺無損」等級</b>。MSE 低且 PSNR 突破 40 dB，代表像素差異完全無法被肉眼察覺，適合要求苛刻的專業儲存用途。</span></div>`;
        } else if (psnr >= 35 && ssim >= 0.95) {
            qualityText = "良好 (Good)";
            ratingCard.setAttribute("data-quality", "good");
            suggestionHTML = `<div style="display: flex; align-items: flex-start; gap: 0.25rem;">${successSvg}<span><b>畫質良好且體積配置均衡</b>。結構相似性高，極為適合一般網路傳輸、社群分享，在大部分標準顯示器上表現完美。</span></div>`;
        } else if (psnr >= 30 && ssim >= 0.9) {
            qualityText = "可接受 (Acceptable)";
            ratingCard.setAttribute("data-quality", "acceptable");
            suggestionHTML = `<div style="display: flex; align-items: flex-start; gap: 0.25rem;">${warningSvg}<span><b>輕微失真，但具備空間節省優勢</b>。在手機小螢幕上觀看影響不大，但若放大或在高解析度螢幕下，文字邊緣可能會出現些微馬賽克或噪點。</span></div>`;
        } else {
            qualityText = "需改善 (Poor)";
            ratingCard.setAttribute("data-quality", "poor");
            suggestionHTML = `<div style="display: flex; align-items: flex-start; gap: 0.25rem;">${dangerSvg}<span><b>畫質損失顯著，不建議使用此壓縮設定</b>。影像出現肉眼可見的模糊與色彩失真。建議提高壓縮品質 (Quality) 參數重新壓縮。</span></div>`;
        }

        ratingValue.innerHTML = `<span class="rating-value-text">${qualityText}</span>`;
        document.getElementById("suggestionText").innerHTML = suggestionHTML;

        // 4 級單項指標描述（與整體評級門檻對齊）
        document.getElementById("psnrDesc").textContent =
            psnr >= 40
                ? "優秀 (視覺無損)"
                : psnr >= 35
                  ? "良好 (畫質均衡)"
                  : psnr >= 30
                    ? "可接受 (有些微失真)"
                    : "較差 (噪訊明顯)";
        document.getElementById("ssimDesc").textContent =
            ssim >= 0.98
                ? "優秀 (結構一致)"
                : ssim >= 0.95
                  ? "良好 (細節保留佳)"
                  : ssim >= 0.9
                    ? "可接受 (邊緣稍模糊)"
                    : "較差 (結構破壞)";
        document.getElementById("mseDesc").textContent =
            mse <= 50
                ? "優秀 (物理色差極低)"
                : mse <= 100
                  ? "良好 (色差輕微)"
                  : mse <= 200
                    ? "可接受 (有輕微色偏)"
                    : "較差 (像素差值顯著)";
    }
})();
