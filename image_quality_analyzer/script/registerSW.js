if ("serviceWorker" in navigator) {
    const registerServiceWorker = () => {
        navigator.serviceWorker.register("./sw.js", { scope: "./" }).catch((err) => {
            console.warn("Service Worker 註冊失敗：", err);
        });
    };

    if (document.readyState === "complete") {
        registerServiceWorker();
    } else {
        window.addEventListener("load", registerServiceWorker);
    }
}
