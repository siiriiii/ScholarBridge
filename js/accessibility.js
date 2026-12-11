
// ==========================================
// SCHOLARBRIDGE
// ACCESSIBILITY AND MOBILE ENGINE
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY =
        "scholarbridge_accessibility";

    const mobileScreen = window.matchMedia(
        "(max-width: 1100px)"
    );

    const defaults = {
        fontSize: "normal",
        highContrast: false,
        reducedMotion: false
    };

    let preferences = { ...defaults };

    let header = null;
    let navigation = null;
    let mobileToggle = null;
    let accessibilityToggle = null;
    let accessibilityPanel = null;
    let backTopButton = null;
    let mainContent = null;

    let menuOpen = false;

    const get = id => document.getElementById(id);


    // ======================================
    // 1. LOAD SAVED PREFERENCES
    // ======================================

    function loadPreferences() {

        try {

            const stored = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );

            if (!stored || typeof stored !== "object") {
                preferences = { ...defaults };
                return;
            }

            preferences = {

                fontSize: [
                    "normal",
                    "large",
                    "extra-large"
                ].includes(stored.fontSize)

                    ? stored.fontSize
                    : "normal",

                highContrast:
                    stored.highContrast === true,

                reducedMotion:
                    stored.reducedMotion === true
            };

        } catch (error) {

            preferences = { ...defaults };

            console.warn(
                "Accessibility storage unavailable.",
                error
            );
        }
    }


    // ======================================
    // 2. SAVE PREFERENCES
    // ======================================

    function savePreferences() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(preferences)
            );

        } catch (error) {

            console.warn(
                "Unable to save accessibility preferences.",
                error
            );
        }
    }


    // ======================================
    // 3. LANGUAGE SUPPORT
    // ======================================

    function isKannada() {

        if (window.ScholarLanguage) {

            return window.ScholarLanguage
                .getLanguage() === "kn";
        }

        return document.documentElement.lang === "kn";
    }

    function translate(en, kn) {

        return isKannada() ? kn : en;
    }


    // ======================================
    // 4. APPLY PREFERENCES
    // ======================================

    function applyPreferences() {

        const root = document.documentElement;

        root.dataset.fontSize =
            preferences.fontSize;

        root.dataset.highContrast =
            String(preferences.highContrast);

        root.dataset.reducedMotion =
            String(preferences.reducedMotion);

        updateAccessibilityControls();
    }


    // ======================================
    // 5. UPDATE ACCESSIBILITY SETTINGS
    // ======================================

    function setFontSize(size) {

        if (![
            "normal",
            "large",
            "extra-large"
        ].includes(size)) {

            return;
        }

        preferences.fontSize = size;

        savePreferences();
        applyPreferences();
    }

    function setHighContrast(enabled) {

        preferences.highContrast =
            Boolean(enabled);

        savePreferences();
        applyPreferences();
    }

    function setReducedMotion(enabled) {

        preferences.reducedMotion =
            Boolean(enabled);

        savePreferences();
        applyPreferences();
    }

    function resetPreferences() {

        preferences = { ...defaults };

        savePreferences();
        applyPreferences();

        console.log(
            "Accessibility preferences reset."
        );
    }


    // ======================================
    // 6. IDENTIFY MAIN CONTENT
    // ======================================

    function findMainContent() {

        mainContent = document.querySelector("main");

        if (!mainContent) {

            mainContent = document.querySelector(
                ".checker-container, " +
                ".explorer-container, " +
                ".hero, " +
                ".checker-hero, " +
                ".explorer-hero"
            );
        }

        if (!mainContent) {
            return;
        }

        if (!mainContent.id) {

            mainContent.id = "scholarMainContent";
        }

        if (mainContent.tagName !== "MAIN") {

            mainContent.setAttribute(
                "role",
                "main"
            );
        }

        if (!mainContent.hasAttribute("tabindex")) {

            mainContent.setAttribute(
                "tabindex",
                "-1"
            );
        }
    }


    // ======================================
    // 7. CREATE SKIP LINK
    // ======================================

    function createSkipLink() {

        if (!mainContent || get("scholarSkipLink")) {
            return;
        }

        const link = document.createElement("a");

        link.id = "scholarSkipLink";

        link.className = "scholar-skip-link";

        link.href = "#" + mainContent.id;

        link.setAttribute("data-no-translate", "");

        link.textContent = translate(
            "Skip to main content",
            "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ತೆರಳಿ"
        );

        link.addEventListener("click", function () {

            mainContent.focus({
                preventScroll: true
            });
        });

        document.body.prepend(link);
    }


    // ======================================
    // 8. IDENTIFY HEADER AND NAVIGATION
    // ======================================

    function findHeader() {

        header = document.querySelector(
            ".explorer-nav, " +
            ".checker-nav, " +
            "header"
        );

        if (!header) {
            return;
        }

        navigation =
            header.querySelector("#navLinks") ||
            header.querySelector(".nav-links") ||
            header.querySelector("nav");

        // Some checker pages use a div
        // instead of a navigation element.

        if (!navigation) {

            const possibleLinks = Array.from(
                header.querySelectorAll("div")
            );

            navigation = possibleLinks.find(element => {

                return element.querySelectorAll(
                    "a[href]"
                ).length >= 2;
            }) || null;
        }

        header.classList.add(
            "scholar-enhanced-header"
        );

        if (navigation) {

            navigation.classList.add(
                "scholar-mobile-navigation"
            );

            if (!navigation.id) {

                navigation.id =
                    "scholarMobileNavigation";
            }

            if (
                navigation.tagName !== "NAV" &&
                !navigation.closest("nav")
            ) {

                navigation.setAttribute(
                    "role",
                    "navigation"
                );
            }

            navigation.setAttribute(
                "aria-label",
                translate(
                    "Main navigation",
                    "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಷನ್"
                )
            );
        }
    }


    // ======================================
    // 9. CREATE HEADER CONTROLS
    // ======================================

    function createHeaderControls() {

        if (!header) {
            return;
        }

        let controls = get("scholarHeaderControls");

        if (!controls) {

            controls = document.createElement("div");

            controls.id = "scholarHeaderControls";

            controls.className =
                "scholar-header-controls";

            header.appendChild(controls);
        }

        const languageSwitcher =
            get("scholarLanguageSwitcher");

        const themeSwitcher =
            get("scholarThemeSwitcher");

        // Reuse existing controls instead of
        // creating duplicate buttons.

        if (languageSwitcher) {
            controls.appendChild(languageSwitcher);
        }

        if (themeSwitcher) {
            controls.appendChild(themeSwitcher);
        }

        createAccessibilityButton(controls);

        if (navigation) {

            createMobileToggle(controls);
        }
    }


    // ======================================
    // 10. CREATE MOBILE MENU BUTTON
    // ======================================

    function createMobileToggle(container) {

        mobileToggle = document.createElement("button");

        mobileToggle.type = "button";

        mobileToggle.id = "scholarMobileToggle";

        mobileToggle.className =
            "scholar-mobile-toggle";

        mobileToggle.setAttribute(
            "data-no-translate",
            ""
        );

        mobileToggle.setAttribute(
            "aria-controls",
            navigation.id
        );

        mobileToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        mobileToggle.innerHTML = `
            <span
                class="scholar-control-icon"
                aria-hidden="true">☰</span>
        `;

        mobileToggle.addEventListener(
            "click",
            function () {
                setMenuOpen(!menuOpen);
            }
        );

        container.appendChild(mobileToggle);

        navigation.addEventListener(
            "click",
            function (event) {

                if (
                    mobileScreen.matches &&
                    event.target.closest("a")
                ) {

                    setMenuOpen(false);
                }
            }
        );

        updateMobileNavigation();
    }


    // ======================================
    // 11. OPEN AND CLOSE MOBILE MENU
    // ======================================

    function setMenuOpen(open) {

        menuOpen = Boolean(open);

        updateMobileNavigation();
    }

    function updateMobileNavigation() {

        if (!navigation || !mobileToggle) {
            return;
        }

        const isMobile = mobileScreen.matches;

        const visible = !isMobile || menuOpen;

        navigation.classList.toggle(
            "scholar-menu-open",
            visible
        );

        navigation.classList.remove("show");

        if (visible) {

            navigation.removeAttribute("inert");

            navigation.removeAttribute(
                "aria-hidden"
            );

        } else {

            navigation.setAttribute("inert", "");

            navigation.setAttribute(
                "aria-hidden",
                "true"
            );
        }

        mobileToggle.setAttribute(
            "aria-expanded",
            String(isMobile && menuOpen)
        );

        mobileToggle.setAttribute(
            "aria-label",

            menuOpen

                ? translate(
                    "Close navigation menu",
                    "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ"
                )

                : translate(
                    "Open navigation menu",
                    "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ"
                )
        );

        mobileToggle.querySelector(
            ".scholar-control-icon"
        ).textContent = menuOpen ? "×" : "☰";
    }


    // ======================================
    // 12. ACCESSIBILITY BUTTON
    // ======================================

    function createAccessibilityButton(container) {

        accessibilityToggle =
            document.createElement("button");

        accessibilityToggle.type = "button";

        accessibilityToggle.id =
            "scholarAccessibilityToggle";

        accessibilityToggle.className =
            "scholar-accessibility-toggle";

        accessibilityToggle.setAttribute(
            "data-no-translate",
            ""
        );

        accessibilityToggle.setAttribute(
            "aria-controls",
            "scholarAccessibilityPanel"
        );

        accessibilityToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        accessibilityToggle.innerHTML = `
            <span
                class="scholar-control-icon"
                aria-hidden="true">♿</span>

            <span class="scholar-control-label">
                Accessibility
            </span>
        `;

        accessibilityToggle.addEventListener(
            "click",
            function () {

                if (!accessibilityPanel) {
                    return;
                }

                if (accessibilityPanel.hidden) {

                    openAccessibilityPanel();

                } else {

                    closeAccessibilityPanel();
                }
            }
        );

        container.appendChild(
            accessibilityToggle
        );
    }


    // ======================================
    // 13. CREATE ACCESSIBILITY PANEL
    // ======================================

    function createAccessibilityPanel() {

        accessibilityPanel =
            document.createElement("section");

        accessibilityPanel.id =
            "scholarAccessibilityPanel";

        accessibilityPanel.className =
            "scholar-accessibility-panel";

        accessibilityPanel.hidden = true;

        accessibilityPanel.setAttribute(
            "data-no-translate",
            ""
        );

        accessibilityPanel.setAttribute(
            "role",
            "region"
        );

        accessibilityPanel.setAttribute(
            "aria-labelledby",
            "scholarAccessibilityTitle"
        );

        accessibilityPanel.innerHTML = `

            <div class="scholar-accessibility-heading">

                <h2 id="scholarAccessibilityTitle">
                    Accessibility Settings
                </h2>

                <button
                    type="button"
                    id="scholarAccessibilityClose"
                    class="scholar-accessibility-close"
                    aria-label="Close accessibility settings">
                    ×
                </button>

            </div>

            <div class="scholar-accessibility-group">

                <h3 id="scholarTextSizeLabel">
                    Text Size
                </h3>

                <div class="scholar-font-buttons"
                     role="group"
                     aria-labelledby="scholarTextSizeLabel">

                    <button
                        type="button"
                        class="scholar-font-btn"
                        data-font-option="normal"
                        aria-label="Normal text size"
                        aria-pressed="true">
                        A
                    </button>

                    <button
                        type="button"
                        class="scholar-font-btn"
                        data-font-option="large"
                        aria-label="Large text size"
                        aria-pressed="false">
                        A+
                    </button>

                    <button
                        type="button"
                        class="scholar-font-btn"
                        data-font-option="extra-large"
                        aria-label="Extra large text size"
                        aria-pressed="false">
                        A++
                    </button>

                </div>
            </div>

            <div class="scholar-accessibility-group">

                <label class="scholar-accessibility-option">

                    <input
                        type="checkbox"
                        id="scholarHighContrast">

                    <span id="scholarHighContrastLabel">
                        High Contrast
                    </span>

                </label>

                <label class="scholar-accessibility-option">

                    <input
                        type="checkbox"
                        id="scholarReducedMotion">

                    <span id="scholarReducedMotionLabel">
                        Reduce Motion
                    </span>

                </label>

            </div>

            <button
                type="button"
                id="scholarAccessibilityReset"
                class="scholar-accessibility-reset">

                Reset Accessibility Settings

            </button>

            <p class="scholar-accessibility-note"
               id="scholarAccessibilityNote">

                Your accessibility preferences are
                stored only in your browser.

            </p>
        `;

        document.body.appendChild(
            accessibilityPanel
        );

        accessibilityPanel.querySelectorAll(
            "[data-font-option]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                function () {

                    setFontSize(
                        button.dataset.fontOption
                    );
                }
            );
        });

        get("scholarHighContrast")
            .addEventListener("change", function () {

                setHighContrast(this.checked);
            });

        get("scholarReducedMotion")
            .addEventListener("change", function () {

                setReducedMotion(this.checked);
            });

        get("scholarAccessibilityReset")
            .addEventListener(
                "click",
                resetPreferences
            );

        get("scholarAccessibilityClose")
            .addEventListener(
                "click",
                closeAccessibilityPanel
            );
    }


    // ======================================
    // 14. OPEN AND CLOSE PANEL
    // ======================================

    function openAccessibilityPanel() {

        if (!accessibilityPanel) {
            return;
        }

        accessibilityPanel.hidden = false;

        accessibilityToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        get("scholarAccessibilityClose").focus();
    }

    function closeAccessibilityPanel(
        restoreFocus = true
    ) {

        if (!accessibilityPanel) {
            return;
        }

        accessibilityPanel.hidden = true;

        accessibilityToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        if (restoreFocus) {

            accessibilityToggle.focus();
        }
    }


    // ======================================
    // 15. UPDATE ACCESSIBILITY CONTROLS
    // ======================================

    function updateAccessibilityControls() {

        if (!accessibilityPanel) {
            return;
        }

        accessibilityPanel.querySelectorAll(
            "[data-font-option]"
        ).forEach(button => {

            button.setAttribute(
                "aria-pressed",

                String(
                    button.dataset.fontOption ===
                    preferences.fontSize
                )
            );
        });

        get("scholarHighContrast").checked =
            preferences.highContrast;

        get("scholarReducedMotion").checked =
            preferences.reducedMotion;
    }


    // ======================================
    // 16. BACK TO TOP BUTTON
    // ======================================

    function createBackTopButton() {

        backTopButton =
            document.createElement("button");

        backTopButton.type = "button";

        backTopButton.id = "scholarBackTop";

        backTopButton.className =
            "scholar-back-top";

        backTopButton.hidden = true;

        backTopButton.setAttribute(
            "data-no-translate",
            ""
        );

        backTopButton.innerHTML =
            '<span aria-hidden="true">↑</span>';

        backTopButton.addEventListener(
            "click",
            function () {

                const reduceMotion =
                    preferences.reducedMotion ||

                    window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches;

                const target = header || mainContent;

                if (target) {

                    if (!target.hasAttribute("tabindex")) {

                        target.setAttribute(
                            "tabindex",
                            "-1"
                        );
                    }

                    target.focus({
                        preventScroll: true
                    });
                }

                window.scrollTo({
                    top: 0,

                    behavior: reduceMotion
                        ? "instant"
                        : "smooth"
                });
            }
        );

        document.body.appendChild(backTopButton);

        window.addEventListener(
            "scroll",
            updateBackTopButton,
            { passive: true }
        );

        updateBackTopButton();
    }

    function updateBackTopButton() {

        if (backTopButton) {

            backTopButton.hidden =
                window.scrollY < 500;
        }
    }


    // ======================================
    // 17. TABLE ACCESSIBILITY
    // ======================================

    function enhanceTables() {

        document.querySelectorAll(
            ".compare-table-wrapper, " +
            ".scholar-responsive-table"
        ).forEach(wrapper => {

            if (!wrapper.hasAttribute("tabindex")) {

                wrapper.setAttribute(
                    "tabindex",
                    "0"
                );
            }

            wrapper.setAttribute(
                "role",
                "region"
            );

            wrapper.setAttribute(
                "aria-label",

                translate(
                    "Scrollable comparison table",
                    "ಸ್ಕ್ರಾಲ್ ಮಾಡಬಹುದಾದ ಹೋಲಿಕೆ ಪಟ್ಟಿ"
                )
            );
        });
    }


    // ======================================
    // 18. UPDATE LANGUAGE LABELS
    // ======================================

    function updateLanguage() {

        function setText(id, en, kn) {

            const element = get(id);

            if (element) {

                const value = translate(en, kn);

                if (element.textContent !== value) {

                    element.textContent = value;
                }
            }
        }

        setText(
            "scholarSkipLink",
            "Skip to main content",
            "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ತೆರಳಿ"
        );

        setText(
            "scholarAccessibilityTitle",
            "Accessibility Settings",
            "ಪ್ರವೇಶಸಾಧ್ಯತೆಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳು"
        );

        setText(
            "scholarTextSizeLabel",
            "Text Size",
            "ಅಕ್ಷರಗಳ ಗಾತ್ರ"
        );

        setText(
            "scholarHighContrastLabel",
            "High Contrast",
            "ಹೆಚ್ಚಿನ ಬಣ್ಣ ವ್ಯತ್ಯಾಸ"
        );

        setText(
            "scholarReducedMotionLabel",
            "Reduce Motion",
            "ಚಲನೆಯನ್ನು ಕಡಿಮೆ ಮಾಡಿ"
        );

        setText(
            "scholarAccessibilityReset",
            "Reset Accessibility Settings",
            "ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸಿ"
        );

        setText(
            "scholarAccessibilityNote",
            "Your accessibility preferences are stored only in your browser.",
            "ನಿಮ್ಮ ಪ್ರವೇಶಸಾಧ್ಯತೆಯ ಆಯ್ಕೆಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ."
        );

        if (accessibilityToggle) {

            const label = translate(
                "Accessibility",
                "ಪ್ರವೇಶಸಾಧ್ಯತೆ"
            );

            accessibilityToggle.querySelector(
                ".scholar-control-label"
            ).textContent = label;

            accessibilityToggle.setAttribute(
                "aria-label",
                label
            );
        }

        const closeButton =
            get("scholarAccessibilityClose");

        if (closeButton) {

            closeButton.setAttribute(
                "aria-label",

                translate(
                    "Close accessibility settings",
                    "ಪ್ರವೇಶಸಾಧ್ಯತೆಯ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮುಚ್ಚಿ"
                )
            );
        }

        const fontLabels = {

            normal: [
                "Normal text size",
                "ಸಾಮಾನ್ಯ ಅಕ್ಷರಗಳ ಗಾತ್ರ"
            ],

            large: [
                "Large text size",
                "ದೊಡ್ಡ ಅಕ್ಷರಗಳ ಗಾತ್ರ"
            ],

            "extra-large": [
                "Extra large text size",
                "ಅತಿ ದೊಡ್ಡ ಅಕ್ಷರಗಳ ಗಾತ್ರ"
            ]
        };

        document.querySelectorAll(
            "[data-font-option]"
        ).forEach(button => {

            const labels =
                fontLabels[button.dataset.fontOption];

            if (labels) {

                button.setAttribute(
                    "aria-label",
                    translate(...labels)
                );
            }
        });

        if (backTopButton) {

            backTopButton.setAttribute(
                "aria-label",

                translate(
                    "Back to top",
                    "ಮೇಲಕ್ಕೆ ಹಿಂತಿರುಗಿ"
                )
            );

            backTopButton.title = translate(
                "Back to top",
                "ಮೇಲಕ್ಕೆ ಹಿಂತಿರುಗಿ"
            );
        }

        updateMobileNavigation();

        enhanceTables();
    }


    // ======================================
    // 19. KEYBOARD AND OUTSIDE CLICK
    // ======================================

    function initializeKeyboardEvents() {

        document.addEventListener(
            "keydown",
            function (event) {

                if (event.key !== "Escape") {
                    return;
                }

                if (
                    accessibilityPanel &&
                    !accessibilityPanel.hidden
                ) {

                    closeAccessibilityPanel();

                    return;
                }

                if (menuOpen && mobileScreen.matches) {

                    setMenuOpen(false);

                    mobileToggle.focus();
                }
            }
        );

        document.addEventListener(
            "click",
            function (event) {

                if (
                    accessibilityPanel &&
                    !accessibilityPanel.hidden &&

                    !accessibilityPanel.contains(
                        event.target
                    ) &&

                    !accessibilityToggle.contains(
                        event.target
                    )
                ) {

                    closeAccessibilityPanel(false);
                }
            }
        );
    }


    // ======================================
    // 20. RESPONSIVE SCREEN CHANGES
    // ======================================

    function handleScreenChange() {

        menuOpen = false;

        if (
            mobileScreen.matches &&
            navigation &&
            navigation.contains(document.activeElement)
        ) {

            mobileToggle.focus();
        }

        updateMobileNavigation();
    }

    if (mobileScreen.addEventListener) {

        mobileScreen.addEventListener(
            "change",
            handleScreenChange
        );

    } else {

        mobileScreen.addListener(
            handleScreenChange
        );
    }


    // ======================================
    // 21. SYNCHRONIZE BROWSER TABS
    // ======================================

    window.addEventListener(
        "storage",
        function (event) {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                loadPreferences();

                applyPreferences();
            }
        }
    );


    // ======================================
    // 22. PUBLIC ACCESSIBILITY API
    // ======================================

    window.ScholarAccessibility = {

        setFontSize,

        setHighContrast,

        setReducedMotion,

        resetPreferences,

        getPreferences: function () {

            return { ...preferences };
        }
    };


    // ======================================
    // 23. INITIALIZE
    // ======================================

    function initialize() {

        loadPreferences();

        findMainContent();

        createSkipLink();

        findHeader();

        if (header) {

            createHeaderControls();

            createAccessibilityPanel();
        }

        createBackTopButton();

        enhanceTables();

        applyPreferences();

        updateLanguage();

        initializeKeyboardEvents();

        document.addEventListener(
            "scholarbridge:language-changed",
            updateLanguage
        );

        const languageObserver =
            new MutationObserver(updateLanguage);

        languageObserver.observe(
            document.documentElement,
            {
                attributes: true,
                attributeFilter: ["lang"]
            }
        );

        // Detect dynamically generated
        // comparison tables.

        const comparisonTable =
            get("comparisonTable");

        if (comparisonTable) {

            const tableObserver =
                new MutationObserver(enhanceTables);

            tableObserver.observe(
                comparisonTable,
                {
                    childList: true,
                    subtree: true
                }
            );
        }

        console.log(
            "ScholarBridge accessibility engine loaded!"
        );

        console.log(
            "Mobile navigation:",
            navigation ? "Enabled" : "Not detected"
        );

        console.log(
            "Accessibility preferences:",
            preferences
        );
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();
    }

})();
