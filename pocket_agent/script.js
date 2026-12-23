(function () {
    "use strict";

    const THEME_KEY = "pocket-agent-site-theme";
    const LANG_KEY = "pocket-agent-site-lang";
    let currentLang = "en";

    function tr(key) {
        const dict = (window.PA_I18N && window.PA_I18N[currentLang]) || (window.PA_I18N && window.PA_I18N.en) || {};
        return dict[key] !== undefined ? dict[key] : key;
    }

    function applyLanguage(lang) {
        const target = lang === "zh-TW" ? "zh-TW" : "en";
        currentLang = target;

        document.documentElement.lang = target === "zh-TW" ? "zh-Hant" : "en";
        document.title = tr("meta.title");

        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            metaDesc.setAttribute("content", tr("meta.desc"));
        }

        document.querySelectorAll("[data-i18n]").forEach(function (el) {
            el.textContent = tr(el.getAttribute("data-i18n"));
        });

        document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
            el.innerHTML = tr(el.getAttribute("data-i18n-html"));
        });

        document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
            el.setAttribute("alt", tr(el.getAttribute("data-i18n-alt")));
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
            el.setAttribute("aria-label", tr(el.getAttribute("data-i18n-aria")));
        });

        document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
            el.setAttribute("title", tr(el.getAttribute("data-i18n-title")));
        });

        document.querySelectorAll(".lang-opt[data-lang]").forEach(function (btn) {
            const active = btn.getAttribute("data-lang") === target;
            btn.classList.toggle("active", active);
            btn.setAttribute("aria-pressed", active ? "true" : "false");
        });
    }

    function initI18n() {
        let initial = "en";
        try {
            const params = new URLSearchParams(window.location.search);
            const paramLang = (params.get("lang") || "").trim().toLowerCase();
            if (paramLang === "zh-tw" || paramLang === "zh" || paramLang === "zh-hant") {
                initial = "zh-TW";
            } else if (paramLang === "en") {
                initial = "en";
            } else {
                const saved = localStorage.getItem(LANG_KEY);
                if (saved === "zh-TW" || saved === "en") {
                    initial = saved;
                }
            }
        } catch (_err) {
            initial = "en";
        }

        applyLanguage(initial);

        document.querySelectorAll(".lang-opt[data-lang]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const next = btn.getAttribute("data-lang");
                applyLanguage(next);
                try {
                    localStorage.setItem(LANG_KEY, currentLang);
                } catch (_err) {
                    // ignore storage restriction
                }
            });
        });
    }

    function initTheme() {
        const root = document.documentElement;
        const toggleBtn = document.getElementById("theme-toggle");
        const sunIcon = document.getElementById("icon-sun");
        const moonIcon = document.getElementById("icon-moon");

        let saved = null;
        try {
            saved = localStorage.getItem(THEME_KEY);
        } catch (_err) {
            saved = null;
        }
        const initial = saved === "light" || saved === "dark" ? saved : "dark";
        applyTheme(initial);

        function applyTheme(theme) {
            root.setAttribute("data-theme", theme);
            if (sunIcon && moonIcon) {
                sunIcon.style.display = theme === "dark" ? "block" : "none";
                moonIcon.style.display = theme === "light" ? "block" : "none";
            }
        }

        if (toggleBtn) {
            toggleBtn.addEventListener("click", function () {
                const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
                const next = current === "dark" ? "light" : "dark";
                applyTheme(next);
                try {
                    localStorage.setItem(THEME_KEY, next);
                } catch (_err) {
                    // ignore storage error under restricted origins
                }
            });
        }
    }

    function initMobileNav() {
        const navToggle = document.getElementById("nav-toggle");
        const navLinks = document.getElementById("nav-links");
        if (!navToggle || !navLinks) {
            return;
        }
        navToggle.addEventListener("click", function () {
            navLinks.classList.toggle("open");
        });
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("open");
            });
        });
    }

    function showToast(message) {
        const toast = document.getElementById("toast");
        if (!toast) {
            return;
        }
        toast.textContent = message;
        toast.classList.add("show");
        window.clearTimeout(showToast._timer);
        showToast._timer = window.setTimeout(function () {
            toast.classList.remove("show");
        }, 2000);
    }

    function copyText(text, btn) {
        function onSuccess() {
            showToast(tr("ui.toast_copied"));
            if (btn) {
                btn.textContent = tr("ui.copied");
                window.setTimeout(function () {
                    btn.textContent = tr("ui.copy");
                }, 1500);
            }
        }

        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard
                .writeText(text)
                .then(onSuccess)
                .catch(function () {
                    fallbackCopy(text, onSuccess);
                });
        } else {
            fallbackCopy(text, onSuccess);
        }
    }

    function fallbackCopy(text, onSuccess) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.top = "-9999px";
        document.body.appendChild(area);
        area.select();
        try {
            document.execCommand("copy");
            onSuccess();
        } catch (_err) {
            showToast(tr("ui.toast_copy_fail"));
        }
        document.body.removeChild(area);
    }

    function initHeroCmdTabs() {
        const HERO_CMDS = {
            "win-ps": {
                prompt: "PS>",
                cmd: "irm https://raw.githubusercontent.com/zanta0529/pocket-agent/main/build_scripts/install.ps1 | iex",
            },
            "win-cmd": {
                prompt: "C:\\>",
                cmd: "curl -fsSLO https://raw.githubusercontent.com/zanta0529/pocket-agent/main/build_scripts/install.cmd && install.cmd",
            },
            posix: {
                prompt: "$",
                cmd: "curl -fsSL https://raw.githubusercontent.com/zanta0529/pocket-agent/main/build_scripts/install.sh | sh",
            },
            uv: {
                prompt: "$",
                cmd: "uv tool install git+https://github.com/zanta0529/pocket-agent",
            },
        };

        const tabs = document.querySelectorAll(".hero-cmd-tab[data-hero-cmd]");
        const promptEl = document.getElementById("hero-cmd-prompt");
        const cmdEl = document.getElementById("hero-cmd");
        if (!tabs.length || !promptEl || !cmdEl) {
            return;
        }

        tabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                const key = tab.getAttribute("data-hero-cmd");
                const entry = key ? HERO_CMDS[key] : null;
                if (!entry) {
                    return;
                }
                tabs.forEach(function (t) {
                    const active = t === tab;
                    t.classList.toggle("active", active);
                    t.setAttribute("aria-pressed", active ? "true" : "false");
                });
                promptEl.textContent = entry.prompt;
                cmdEl.textContent = entry.cmd;
            });
        });
    }

    function initCopyButtons() {
        document.querySelectorAll("[data-copy-target]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                const targetId = btn.getAttribute("data-copy-target");
                const targetEl = targetId ? document.getElementById(targetId) : null;
                if (!targetEl) {
                    return;
                }
                copyText(targetEl.textContent.trim(), btn);
            });
        });
    }

    function initInstallTabs() {
        const tabs = document.querySelectorAll(".install-tab");
        const panels = document.querySelectorAll(".install-panel");
        tabs.forEach(function (tab) {
            tab.addEventListener("click", function () {
                const key = tab.getAttribute("data-install-tab");
                tabs.forEach(function (t) {
                    t.classList.toggle("active", t === tab);
                });
                panels.forEach(function (p) {
                    p.classList.toggle("active", p.getAttribute("data-install-panel") === key);
                });
            });
        });
    }

    function initShowcaseTabs() {
        const tabs = document.querySelectorAll(".tab-btn[data-shot-tab]");
        const thumbs = document.querySelectorAll(".thumb-item[data-shot-tab]");
        const panels = document.querySelectorAll(".showcase-panel[data-shot-panel]");

        function activate(key) {
            tabs.forEach(function (t) {
                t.classList.toggle("active", t.getAttribute("data-shot-tab") === key);
            });
            thumbs.forEach(function (th) {
                th.classList.toggle("active", th.getAttribute("data-shot-tab") === key);
            });
            panels.forEach(function (p) {
                p.classList.toggle("active", p.getAttribute("data-shot-panel") === key);
            });
        }

        tabs.forEach(function (t) {
            t.addEventListener("click", function () {
                activate(t.getAttribute("data-shot-tab"));
            });
        });

        thumbs.forEach(function (th) {
            th.addEventListener("click", function () {
                activate(th.getAttribute("data-shot-tab"));
            });
        });
    }

    function initScreenshotStagesAndLightbox() {
        const lightbox = document.getElementById("lightbox");
        const lightboxImg = document.getElementById("lightbox-img");
        const lightboxCaption = document.getElementById("lightbox-caption");
        const lightboxClose = document.getElementById("lightbox-close");

        function openLightbox(src, alt) {
            if (!lightbox || !lightboxImg || !lightboxCaption) {
                return;
            }
            lightboxImg.src = src;
            lightboxImg.alt = alt || "";
            lightboxCaption.textContent = alt || "";
            lightbox.classList.add("open");
        }

        function closeLightbox() {
            if (!lightbox) {
                return;
            }
            lightbox.classList.remove("open");
        }

        if (lightboxClose) {
            lightboxClose.addEventListener("click", closeLightbox);
        }
        if (lightbox) {
            lightbox.addEventListener("click", function (e) {
                if (e.target === lightbox) {
                    closeLightbox();
                }
            });
        }
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") {
                closeLightbox();
            }
        });

        document.querySelectorAll(".shot-stage").forEach(function (stage) {
            const img = stage.querySelector("img");
            if (!img) {
                return;
            }

            function markLoaded() {
                if (img.naturalWidth > 0) {
                    stage.classList.add("has-image");
                }
            }

            function markMissing() {
                stage.classList.remove("has-image");
            }

            if (img.complete) {
                if (img.naturalWidth > 0) {
                    markLoaded();
                } else {
                    markMissing();
                }
            }

            img.addEventListener("load", markLoaded);
            img.addEventListener("error", markMissing);
            img.addEventListener("click", function () {
                if (stage.classList.contains("has-image")) {
                    openLightbox(img.getAttribute("src"), img.getAttribute("alt"));
                }
            });
        });
    }

    document.addEventListener("DOMContentLoaded", function () {
        initI18n();
        initTheme();
        initMobileNav();
        initCopyButtons();
        initHeroCmdTabs();
        initInstallTabs();
        initShowcaseTabs();
        initScreenshotStagesAndLightbox();
    });
})();
