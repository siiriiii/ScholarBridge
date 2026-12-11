
// ==========================================
// SCHOLARBRIDGE - DARK MODE ENGINE
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY = "scholarbridge_theme";

    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    let currentTheme = "light";

    let manualPreference = false;


    // ======================================
    // 1. DETECT SYSTEM THEME
    // ======================================

    function getSystemTheme() {

        return systemTheme.matches
            ? "dark"
            : "light";
    }


    // ======================================
    // 2. LOAD SAVED THEME
    // ======================================

    function loadThemePreference() {

        try {

            const savedTheme =
                localStorage.getItem(STORAGE_KEY);

            if (
                savedTheme === "dark" ||
                savedTheme === "light"
            ) {

                manualPreference = true;

                return savedTheme;
            }

        } catch (error) {

            console.warn(
                "Theme storage unavailable:",
                error
            );
        }

        manualPreference = false;

        return getSystemTheme();
    }


    // ======================================
    // 3. SAVE THEME PREFERENCE
    // ======================================

    function saveThemePreference(theme) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                theme
            );

        } catch (error) {

            console.warn(
                "Unable to save theme preference:",
                error
            );
        }
    }


    // ======================================
    // 4. APPLY THEME
    // ======================================

    function applyTheme(theme) {

        if (
            theme !== "light" &&
            theme !== "dark"
        ) {

            return;
        }

        currentTheme = theme;

        document.documentElement.setAttribute(
            "data-theme",
            currentTheme
        );

        updateThemeButton();
    }


    // ======================================
    // 5. SET THEME
    // ======================================

    function setTheme(theme) {

        if (
            theme !== "light" &&
            theme !== "dark"
        ) {

            return;
        }

        manualPreference = true;

        applyTheme(theme);

        saveThemePreference(theme);

        document.dispatchEvent(

            new CustomEvent(
                "scholarbridge:theme-changed",

                {
                    detail: {
                        theme: currentTheme
                    }
                }
            )
        );

        console.log(
            "ScholarBridge theme:",
            currentTheme
        );
    }


    // ======================================
    // 6. TOGGLE THEME
    // ======================================

    function toggleTheme() {

        const nextTheme =
            currentTheme === "dark"
                ? "light"
                : "dark";

        setTheme(nextTheme);
    }


    // ======================================
    // 7. RESET TO SYSTEM PREFERENCE
    // ======================================

    function resetTheme() {

        manualPreference = false;

        try {

            localStorage.removeItem(
                STORAGE_KEY
            );

        } catch (error) {

            console.warn(
                "Unable to reset saved theme:",
                error
            );
        }

        applyTheme(getSystemTheme());

        console.log(
            "Theme reset to system preference."
        );
    }


    // ======================================
    // 8. GET CURRENT LANGUAGE
    // ======================================

    function getCurrentLanguage() {

        if (window.ScholarLanguage) {

            return window.ScholarLanguage
                .getLanguage();
        }

        return document.documentElement.lang
            === "kn"
            ? "kn"
            : "en";
    }


    // ======================================
    // 9. UPDATE THEME BUTTON
    // ======================================

    function updateThemeButton() {

        const button = document.getElementById(
            "scholarThemeSwitcher"
        );

        if (!button) {

            return;
        }

        const icon = button.querySelector(
            ".theme-icon"
        );

        const label = button.querySelector(
            ".theme-label"
        );

        const isDark =
            currentTheme === "dark";

        const isKannada =
            getCurrentLanguage() === "kn";

        const iconText = isDark
            ? "☀"
            : "☾";

        const labelText = isKannada

            ? (
                isDark
                    ? "ಬೆಳಕಿನ ಮೋಡ್"
                    : "ಕತ್ತಲೆ ಮೋಡ್"
              )

            : (
                isDark
                    ? "Light Mode"
                    : "Dark Mode"
              );

        if (icon.textContent !== iconText) {

            icon.textContent = iconText;
        }

        if (label.textContent !== labelText) {

            label.textContent = labelText;
        }

        button.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        button.setAttribute(
            "aria-label",

            isKannada

                ? "ಕತ್ತಲೆ ಮೋಡ್"

                : "Dark mode"
        );

        button.title = labelText;
    }


    // ======================================
    // 10. CREATE THEME BUTTON
    // ======================================

    function createThemeButton() {

        if (document.getElementById(
            "scholarThemeSwitcher"
        )) {

            return;
        }

        const button =
            document.createElement("button");

        button.type = "button";

        button.id = "scholarThemeSwitcher";

        button.className = "theme-switcher";

        // Prevent interference from the
        // automatic translation engine.

        button.setAttribute(
            "data-no-translate",
            ""
        );

        button.setAttribute(
            "aria-pressed",
            "false"
        );

        button.innerHTML = `

            <span
                class="theme-icon"
                aria-hidden="true">

                ☾

            </span>

            <span class="theme-label">

                Dark Mode

            </span>
        `;

        const languageSwitcher =
            document.getElementById(
                "scholarLanguageSwitcher"
            );

        const header = document.querySelector(

            ".explorer-nav, " +
            ".checker-nav, " +
            "header"
        );

        if (
            languageSwitcher &&
            languageSwitcher.parentElement
        ) {

            languageSwitcher.insertAdjacentElement(
                "afterend",
                button
            );

        } else if (header) {

            header.appendChild(button);

        } else {

            button.classList.add(
                "theme-floating"
            );

            document.body.appendChild(button);
        }

        button.addEventListener(
            "click",
            toggleTheme
        );

        updateThemeButton();
    }


    // ======================================
    // 11. DETECT SYSTEM THEME CHANGES
    // ======================================

    function handleSystemThemeChange() {

        if (!manualPreference) {

            applyTheme(getSystemTheme());
        }
    }

    if (systemTheme.addEventListener) {

        systemTheme.addEventListener(
            "change",
            handleSystemThemeChange
        );

    } else if (systemTheme.addListener) {

        systemTheme.addListener(
            handleSystemThemeChange
        );
    }


    // ======================================
    // 12. SYNCHRONIZE MULTIPLE TABS
    // ======================================

    window.addEventListener(

        "storage",

        function (event) {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                applyTheme(
                    loadThemePreference()
                );
            }
        }
    );


    // ======================================
    // 13. LANGUAGE COMPATIBILITY
    // ======================================

    document.addEventListener(

        "scholarbridge:language-changed",

        updateThemeButton
    );

    // Also detect the initial language
    // loaded asynchronously from JSON.

    const languageObserver =
        new MutationObserver(function () {

            updateThemeButton();
        });

    languageObserver.observe(

        document.documentElement,

        {
            attributes: true,

            attributeFilter: ["lang"]
        }
    );


    // ======================================
    // 14. PUBLIC THEME API
    // ======================================

    window.ScholarTheme = {

        setTheme,

        toggleTheme,

        resetTheme,

        getTheme: function () {

            return currentTheme;
        }
    };


    // ======================================
    // 15. APPLY INITIAL THEME
    // ======================================

    applyTheme(
        loadThemePreference()
    );


    // ======================================
    // 16. INITIALIZE THEME SYSTEM
    // ======================================

    function initialize() {

        createThemeButton();

        updateThemeButton();

        console.log(
            "ScholarBridge theme engine loaded!"
        );

        console.log(
            "Current theme:",
            currentTheme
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
