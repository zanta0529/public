(() => {
    "use strict";

    // 狀態變數
    let originalFile = null;
    let compressedFile = null;
    const previewObjectUrls = { original: null, compressed: null };
    let activeWorker = null;
    let analysisRequestId = 0;
    let isAnalyzing = false;
    let hasValidResult = false;

    const analyzeBtn = document.getElementById("analyzeBtn");
    const errorAlert = document.getElementById("errorAlert");
    const resultsSection = document.getElementById("resultsSection");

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

    window.addEventListener("pagehide", () => {
        cleanupActiveWorker();
        if (previewObjectUrls.original) {
            URL.revokeObjectURL(previewObjectUrls.original);
            previewObjectUrls.original = null;
        }
        if (previewObjectUrls.compressed) {
            URL.revokeObjectURL(previewObjectUrls.compressed);
            previewObjectUrls.compressed = null;
        }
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

    // 統一處理檔案選擇與樣式/圖片預覽反饋
    function handleFileSelection(file, type, nameId, zoneId) {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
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

        // 取得該上傳區與圖片預覽相關 DOM 元件
        const zone = document.getElementById(zoneId);
        const placeholder = zone.querySelector(".upload-placeholder");
        const previewContainer = zone.querySelector(".preview-container");
        const previewImg = zone.querySelector(".preview-img");

        // 釋放前一次預覽 Blob URL 並建立新預覽圖
        if (previewObjectUrls[type]) {
            URL.revokeObjectURL(previewObjectUrls[type]);
        }
        const objectUrl = URL.createObjectURL(file);
        previewObjectUrls[type] = objectUrl;
        previewImg.src = objectUrl;

        // 隱藏 Icon 與文字，顯示圖片預覽
        placeholder.style.display = "none";
        previewContainer.style.display = "flex";

        const nameDisplay = document.getElementById(nameId);
        nameDisplay.textContent = `✓ ${file.name} (${(file.size / 1024).toFixed(2)} KB)`;

        if (originalFile && compressedFile) {
            analyzeBtn.disabled = false;
            analyzeBtn.querySelector("span").textContent = "開始分析品質";
        }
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

    // 分析按鈕點擊事件
    analyzeBtn.addEventListener("click", async () => {
        if (!originalFile || !compressedFile || isAnalyzing) return;

        const origSnapshot = originalFile;
        const compSnapshot = compressedFile;
        const currentRequestId = ++analysisRequestId;
        isAnalyzing = true;
        clearError();

        analyzeBtn.disabled = true;
        analyzeBtn.querySelector("span").textContent = "分析比對中...";

        try {
            const result = await performAnalysis(origSnapshot, compSnapshot, currentRequestId);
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
                analyzeBtn.disabled = !(originalFile && compressedFile);
                analyzeBtn.querySelector("span").textContent = hasValidResult ? "重新分析" : "開始分析品質";
            }
        }
    });

    // 載入圖片 Promise（直接透過 Blob URL 載入並於完成後立即釋放）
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
                reject(new Error("圖片載入失敗"));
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

    async function performAnalysis(origFile, compFile, requestId) {
        const [img1, img2] = await Promise.all([loadImage(origFile), loadImage(compFile)]);
        if (requestId !== analysisRequestId) {
            throw new Error("分析已取消");
        }

        const width = img1.naturalWidth || img1.width;
        const height = img1.naturalHeight || img1.height;
        const width2 = img2.naturalWidth || img2.width;
        const height2 = img2.naturalHeight || img2.height;

        if (width !== width2 || height !== height2) {
            throw new Error("兩張圖片的解析度（寬 x 高）必須完全相同，否則無法進行比對。");
        }

        const data1 = getImageData(img1).data;
        const data2 = getImageData(img2).data;
        const reduction = origFile.size > 0 ? ((origFile.size - compFile.size) / origFile.size) * 100 : 0;

        return new Promise((resolve, reject) => {
            cleanupActiveWorker();

            const worker = new Worker("./analyzer-worker.js");
            activeWorker = worker;

            worker.onmessage = function (e) {
                const { mse, psnr, ssim } = e.data;
                cleanupActiveWorker();
                resolve({ mse, psnr, ssim, reduction, width, height });
            };

            worker.onerror = function () {
                cleanupActiveWorker();
                reject(new Error("分析計算時發生 Worker 錯誤。"));
            };

            // 直接將 Uint8ClampedArray 的 buffer 作為 Transferable Objects 進行零複製傳遞
            // 傳入後主執行緒中該 buffer 會被釋放，有助於降低大圖記憶體佔用
            worker.postMessage({ data1: data1.buffer, data2: data2.buffer, width, height }, [
                data1.buffer,
                data2.buffer,
            ]);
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
            infoSavedEl.textContent = `${(savedBytes / 1024).toFixed(2)} KB`;
            infoSavedEl.style.color = "var(--success)";
        } else {
            sizeStatLabel.textContent = "體積增加 Size";
            sizeReductionEl.textContent = `+${Math.abs(reduction).toFixed(2)}%`;
            infoSavedLabel.textContent = "體積增加 (Size Increased)";
            infoSavedEl.textContent = `+${(Math.abs(savedBytes) / 1024).toFixed(2)} KB`;
            infoSavedEl.style.color = "var(--warning)";
        }

        document.getElementById("imgDimensions").textContent = `${width} × ${height} px`;
        document.getElementById("infoOrigSize").textContent = (origFile.size / 1024).toFixed(2) + " KB";
        document.getElementById("infoCompSize").textContent = (compFile.size / 1024).toFixed(2) + " KB";

        const ratingCard = document.getElementById("ratingCard");
        const ratingValue = document.getElementById("ratingValue");
        let qualityText = "",
            suggestionHTML = "";

        // 以高相容性、防空白方塊的 SVG 圖示作為結論前綴
        const successSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--success); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        const warningSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--warning); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path></svg>`;
        const dangerSvg = `<svg aria-hidden="true" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" style="color: var(--danger); margin-right: 0.5rem; vertical-align: text-bottom; flex-shrink: 0;"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;

        if (psnr >= 40 && ssim >= 0.98) {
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

        // 更新各指標個別評分描述 (移除了 emoji，避免在特定系統顯示為白色方塊)
        document.getElementById("psnrDesc").textContent =
            psnr >= 40 ? "優秀 (視覺無損)" : psnr >= 30 ? "可接受 (有些微失真)" : "較差 (噪訊明顯)";
        document.getElementById("ssimDesc").textContent =
            ssim >= 0.98 ? "優秀 (結構一致)" : ssim >= 0.9 ? "可接受 (邊緣稍模糊)" : "較差 (結構破壞)";
        document.getElementById("mseDesc").textContent =
            mse <= 50 ? "優秀 (物理色差極低)" : mse <= 200 ? "可接受 (有輕微色偏)" : "較差 (像素差值顯著)";
    }
})();
