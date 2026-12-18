
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileNavigation = window.matchMedia("(max-width: 1100px)");

    // =====================================================
    // 01 — ELEMENT HELPERS
    // =====================================================

    const get = (selector, root = document) => root.querySelector(selector);
    const getAll = (selector, root = document) => [...root.querySelectorAll(selector)];

    // =====================================================
    // 02 — HEADER AND NAVIGATION
    // =====================================================

    const header = get("#siteHeader");
    const menuButton = get("#menuToggle");
    const nav = get("#mainNav");
    const dropdown = get(".nav-dropdown");
    const dropdownButton = get("#servicesToggle");
    const dropdownMenu = get("#servicesMenu");

    const closeDropdown = () => {
        dropdown?.classList.remove("is-open");
        dropdownButton?.setAttribute("aria-expanded", "false");
    };

    const closeMenu = () => {
        nav?.classList.remove("is-open");
        menuButton?.classList.remove("is-active");
        menuButton?.setAttribute("aria-expanded", "false");
        menuButton?.setAttribute("aria-label", "Open navigation menu");
        document.body.classList.remove("menu-open");
        closeDropdown();
    };

    const openMenu = () => {
        if (!nav || !menuButton) return;

        nav.classList.add("is-open");
        menuButton.classList.add("is-active");
        menuButton.setAttribute("aria-expanded", "true");
        menuButton.setAttribute("aria-label", "Close navigation menu");
        document.body.classList.add("menu-open");
    };

    menuButton?.addEventListener("click", () => {
        const isOpen = nav?.classList.contains("is-open") ?? false;

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    dropdownButton?.addEventListener("click", (event) => {
        if (!mobileNavigation.matches) return;

        event.preventDefault();
        event.stopPropagation();

        const isOpen = dropdown?.classList.toggle("is-open") ?? false;
        dropdownButton.setAttribute("aria-expanded", String(isOpen));
    });

    nav?.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            if (mobileNavigation.matches) {
                closeMenu();
            }
        });
    });

    document.addEventListener("click", (event) => {
        const target = event.target;

        if (!(target instanceof Node)) return;

        if (
            dropdown &&
            !dropdown.contains(target) &&
            mobileNavigation.matches
        ) {
            closeDropdown();
        }

        if (
            nav &&
            menuButton &&
            !nav.contains(target) &&
            !menuButton.contains(target) &&
            mobileNavigation.matches
        ) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    mobileNavigation.addEventListener("change", (event) => {
        if (!event.matches) {
            closeMenu();
        }
    });

    // =====================================================
    // 03 — HEADER SCROLL EFFECT
    // =====================================================

    const updateHeader = () => {
        header?.classList.toggle("scrolled", window.scrollY > 40);
    };

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    // =====================================================
    // 04 — ACTIVE NAVIGATION LINK
    // =====================================================

    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const navLinks = getAll("#mainNav a[href]");

    navLinks.forEach((link) => {
        try {
            const linkUrl = new URL(link.href, window.location.origin);
            const linkPath = linkUrl.pathname.replace(/\/+$/, "") || "/";

            if (linkPath === currentPath) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");

                const parentDropdown = link.closest(".nav-dropdown");
                parentDropdown?.classList.add("active");
            } else {
                link.removeAttribute("aria-current");
            }
        } catch {
            // Ignore invalid or non-standard navigation links.
        }
    });

    // =====================================================
    // 05 — SMOOTH IN-PAGE NAVIGATION
    // =====================================================

    getAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const href = link.getAttribute("href");

            if (!href || href === "#") return;

            const targetId = href.slice(1);
            let target = null;

            try {
                target = document.getElementById(decodeURIComponent(targetId));
            } catch {
                target = null;
            }

            if (!target) return;

            event.preventDefault();

            const headerHeight = header?.offsetHeight ?? 0;
            const targetTop =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight -
                12;

            window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: reducedMotion.matches ? "auto" : "smooth"
            });

            if (mobileNavigation.matches) {
                closeMenu();
            }
        });
    });

    // =====================================================
    // 06 — REVEAL ANIMATIONS
    // =====================================================

    const revealItems = getAll(
        ".reveal, .reveal-up, .fade-in, [data-reveal]"
    );

    if ("IntersectionObserver" in window && !reducedMotion.matches) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                });
            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealItems.forEach((item) => revealObserver.observe(item));
    } else {
        revealItems.forEach((item) => item.classList.add("is-visible"));
    }

    // =====================================================
    // 07 — PORTFOLIO FILTERS
    // Works only if filter buttons and data-category items
    // are present on a page.
    // =====================================================

    const portfolioFilters = getAll("[data-portfolio-filter]");
    const portfolioItems = getAll("[data-portfolio-category]");

    if (portfolioFilters.length && portfolioItems.length) {
        portfolioFilters.forEach((filterButton) => {
            filterButton.addEventListener("click", () => {
                const selected = filterButton.dataset.portfolioFilter || "all";

                portfolioFilters.forEach((button) => {
                    const active = button === filterButton;
                    button.classList.toggle("is-active", active);
                    button.setAttribute("aria-pressed", String(active));
                });

                portfolioItems.forEach((item) => {
                    const categories = (item.dataset.portfolioCategory || "")
                        .split(",")
                        .map((value) => value.trim().toLowerCase());

                    const visible =
                        selected === "all" ||
                        categories.includes(selected.toLowerCase());

                    item.hidden = !visible;
                });
            });
        });
    }

    // =====================================================
    // 08 — FAQ ACCORDION
    // Enhances FAQ buttons only; static FAQ content remains
    // unchanged if there are no accordion buttons.
    // =====================================================

    getAll(".faq-item").forEach((faqItem, index) => {
        const trigger = get(
            "button[aria-expanded], .faq-question",
            faqItem
        );

        const answer = get(
            ".faq-answer, [data-faq-answer]",
            faqItem
        );

        if (!trigger || !answer) return;

        const answerId = answer.id || `sak-faq-answer-${index + 1}`;
        answer.id = answerId;

        trigger.setAttribute("aria-controls", answerId);

        const initiallyOpen =
            trigger.getAttribute("aria-expanded") === "true";

        answer.hidden = !initiallyOpen;

        trigger.addEventListener("click", () => {
            const willOpen =
                trigger.getAttribute("aria-expanded") !== "true";

            trigger.setAttribute("aria-expanded", String(willOpen));
            answer.hidden = !willOpen;
            faqItem.classList.toggle("is-open", willOpen);
        });
    });

    // =====================================================
    // 09 — NUMBER COUNTERS
    // Activates only elements using data-counter.
    // =====================================================

    const counters = getAll("[data-counter]");

    const animateCounter = (element) => {
        if (element.dataset.counterDone === "true") return;

        const target = Number(element.dataset.counter);

        if (!Number.isFinite(target)) return;

        element.dataset.counterDone = "true";

        if (reducedMotion.matches) {
            element.textContent = target.toLocaleString();
            return;
        }

        const duration = 1400;
        const startTime = performance.now();

        const update = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);

            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };

        requestAnimationFrame(update);
    };

    if ("IntersectionObserver" in window && counters.length) {
        const counterObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach((counter) => counterObserver.observe(counter));
    } else {
        counters.forEach(animateCounter);
    }

    // =====================================================
    // 10 — BACK TO TOP
    // =====================================================

    const backToTop = get("#backToTop");

    const updateBackToTop = () => {
        if (!backToTop) return;

        backToTop.classList.toggle("is-visible", window.scrollY > 500);
        backToTop.setAttribute(
            "aria-hidden",
            String(window.scrollY <= 500)
        );
    };

    updateBackToTop();

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    backToTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: reducedMotion.matches ? "auto" : "smooth"
        });
    });

    // =====================================================
    // 11 — CURRENT YEAR
    // =====================================================

    const currentYear = get("#currentYear");

    if (currentYear) {
        currentYear.textContent = String(new Date().getFullYear());
    }

    // =====================================================
    // 12 — IMAGE LOADING
    // =====================================================

    getAll("img[data-src]").forEach((image) => {
        image.loading = "lazy";
        image.src = image.dataset.src;
        image.removeAttribute("data-src");
    });

    getAll("img").forEach((image) => {
        if (!image.hasAttribute("loading")) {
            image.loading = "lazy";
        }

        image.addEventListener("error", () => {
            image.classList.add("image-load-error");
        }, { once: true });
    });

    // =====================================================
    // 13 — VIDEO EMBEDS
    // =====================================================

    getAll("iframe").forEach((frame) => {
        if (!frame.hasAttribute("loading")) {
            frame.loading = "lazy";
        }

        if (!frame.hasAttribute("title")) {
            frame.title = "SAK Films video content";
        }

        frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    });

    // =====================================================
    // 14 — EXTERNAL LINK SAFETY
    // =====================================================

    getAll('a[target="_blank"]').forEach((link) => {
        const relValues = new Set(
            (link.getAttribute("rel") || "")
                .split(/\s+/)
                .filter(Boolean)
        );

        relValues.add("noopener");
        relValues.add("noreferrer");

        link.setAttribute("rel", [...relValues].join(" "));
    });

    // =====================================================
    // 15 — CONTACT FORM VALIDATION
    // Does not prevent valid ASP.NET form submissions.
    // =====================================================

    getAll("form").forEach((form) => {
        form.addEventListener("submit", (event) => {
            if (!form.checkValidity()) {
                event.preventDefault();
                form.classList.add("has-validation-errors");

                const firstInvalid = get(":invalid", form);
                firstInvalid?.focus();
                firstInvalid?.reportValidity();
            } else {
                form.classList.remove("has-validation-errors");
            }
        });

        form.addEventListener("input", (event) => {
            const field = event.target;

            if (!(field instanceof HTMLInputElement ||
                  field instanceof HTMLTextAreaElement ||
                  field instanceof HTMLSelectElement)) {
                return;
            }

            if (field.checkValidity()) {
                field.classList.remove("input-validation-error");
            }
        });
    });

    // =====================================================
    // 16 — OPTIONAL PRELOADER
    // If #sitePreloader exists, dismiss it after page load.
    // =====================================================

    const preloader = get("#sitePreloader");

    const hidePreloader = () => {
        if (!preloader) return;

        preloader.classList.add("is-loaded");

        window.setTimeout(() => {
            preloader.hidden = true;
        }, reducedMotion.matches ? 0 : 450);
    };

    if (document.readyState === "complete") {
        hidePreloader();
    } else {
        window.addEventListener("load", hidePreloader, { once: true });
    }

    // =====================================================
    // 17 — COOKIE CONSENT
    // Essential cookies are always enabled.
    // Optional analytics/marketing require permission.
    // =====================================================

    const CONSENT_STORAGE_KEY = "sakFilmsCookieConsent";
    const CONSENT_VERSION = 1;
    const CONSENT_LIFETIME_DAYS = 180;

    const banner = get("#cookieConsent");
    const overlay = get("#cookieSettingsOverlay");
    const dialog = get("#cookieSettingsDialog");

    const acceptAllButton = get("#acceptAllCookies");
    const rejectAllButton = get("#rejectAllCookies");
    const openSettingsButton = get("#openCookieSettings");
    const closeSettingsButton = get("#closeCookieSettings");
    const saveSettingsButton = get("#saveCookieSettings");
    const rejectOptionalButton = get("#rejectOptionalCookies");
    const footerSettingsButton = get("#footerCookieSettings");

    const analyticsCheckbox = get("#analyticsCookies");
    const marketingCheckbox = get("#marketingCookies");

    let previousFocusedElement = null;
    let bannerHideTimer = null;
    let dialogCloseTimer = null;

    const readConsent = () => {
        try {
            const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);

            if (!raw) return null;

            const value = JSON.parse(raw);

            if (
                !value ||
                value.version !== CONSENT_VERSION ||
                typeof value.savedAt !== "number" ||
                typeof value.analytics !== "boolean" ||
                typeof value.marketing !== "boolean"
            ) {
                return null;
            }

            const age = Date.now() - value.savedAt;
            const maximumAge =
                CONSENT_LIFETIME_DAYS * 24 * 60 * 60 * 1000;

            if (age < 0 || age > maximumAge) {
                window.localStorage.removeItem(CONSENT_STORAGE_KEY);
                return null;
            }

            return value;
        } catch {
            return null;
        }
    };

    const applyConsent = (consent) => {
        const detail = {
            necessary: true,
            analytics: Boolean(consent.analytics),
            marketing: Boolean(consent.marketing)
        };

        document.documentElement.dataset.cookieAnalytics =
            detail.analytics ? "granted" : "denied";

        document.documentElement.dataset.cookieMarketing =
            detail.marketing ? "granted" : "denied";

        window.dispatchEvent(
            new CustomEvent("sakfilms:cookie-consent-updated", {
                detail
            })
        );
    };

    const hideCookieBanner = () => {
        if (!banner) return;

        banner.classList.remove("is-visible");

        if (bannerHideTimer) {
            window.clearTimeout(bannerHideTimer);
        }

        bannerHideTimer = window.setTimeout(() => {
            banner.hidden = true;
        }, 280);
    };

    const showCookieBanner = () => {
        if (!banner) return;

        banner.hidden = false;

        window.requestAnimationFrame(() => {
            banner.classList.add("is-visible");
        });
    };

    const closeCookieSettings = (restoreFocus = true) => {
        if (!overlay) return;

        overlay.classList.remove("is-visible");
        document.body.classList.remove("cookie-settings-open");

        if (dialogCloseTimer) {
            window.clearTimeout(dialogCloseTimer);
        }

        dialogCloseTimer = window.setTimeout(() => {
            overlay.hidden = true;
        }, 230);

        if (
            restoreFocus &&
            previousFocusedElement instanceof HTMLElement
        ) {
            previousFocusedElement.focus();
        }
    };

    const openCookieSettings = () => {
        if (!overlay || !dialog) return;

        previousFocusedElement = document.activeElement;

        const savedConsent = readConsent();

        if (analyticsCheckbox) {
            analyticsCheckbox.checked =
                savedConsent?.analytics ?? false;
        }

        if (marketingCheckbox) {
            marketingCheckbox.checked =
                savedConsent?.marketing ?? false;
        }

        overlay.hidden = false;
        document.body.classList.add("cookie-settings-open");

        window.requestAnimationFrame(() => {
            overlay.classList.add("is-visible");
            dialog.focus();
        });
    };

    const saveCookieConsent = (analytics, marketing) => {
        const consent = {
            version: CONSENT_VERSION,
            necessary: true,
            analytics: Boolean(analytics),
            marketing: Boolean(marketing),
            savedAt: Date.now()
        };

        try {
            window.localStorage.setItem(
                CONSENT_STORAGE_KEY,
                JSON.stringify(consent)
            );
        } catch {
            // The page remains usable if browser storage is unavailable.
        }

        applyConsent(consent);
        hideCookieBanner();
        closeCookieSettings();
    };

    // Load existing saved preference or show the first-visit banner.
    const existingConsent = readConsent();

    if (existingConsent) {
        applyConsent(existingConsent);
    } else {
        showCookieBanner();

        // Until a choice is made, optional categories remain denied.
        applyConsent({
            analytics: false,
            marketing: false
        });
    }

    // Accept all cookie categories.
    acceptAllButton?.addEventListener("click", () => {
        saveCookieConsent(true, true);
    });

    // Reject optional cookie categories.
    rejectAllButton?.addEventListener("click", () => {
        saveCookieConsent(false, false);
    });

    // Open cookie settings from the banner.
    openSettingsButton?.addEventListener("click", openCookieSettings);

    // Open cookie settings from the footer.
    footerSettingsButton?.addEventListener("click", openCookieSettings);

    // Close cookie settings.
    closeSettingsButton?.addEventListener("click", () => {
        closeCookieSettings();
    });

    // Save selected preferences.
    saveSettingsButton?.addEventListener("click", () => {
        saveCookieConsent(
            analyticsCheckbox?.checked ?? false,
            marketingCheckbox?.checked ?? false
        );
    });

    // Reject all optional categories from the settings dialog.
    rejectOptionalButton?.addEventListener("click", () => {
        saveCookieConsent(false, false);
    });

    // Close the dialog by clicking the overlay.
    overlay?.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeCookieSettings();
        }
    });

    // Keyboard accessibility: Escape and focus trap.
    dialog?.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            closeCookieSettings();
            return;
        }

        if (event.key !== "Tab") return;

        const focusableElements = getAll(
            'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
            dialog
        );

        if (!focusableElements.length) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (
            event.shiftKey &&
            document.activeElement === first
        ) {
            event.preventDefault();
            last.focus();
        } else if (
            !event.shiftKey &&
            document.activeElement === last
        ) {
            event.preventDefault();
            first.focus();
        }
    });

    // =====================================================
    // 18 — GLOBAL ERROR-SAFE INITIAL STATE
    // =====================================================

    document.documentElement.classList.add("site-ready");
});
