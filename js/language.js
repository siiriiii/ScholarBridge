
// ==========================================
// SCHOLARBRIDGE - LANGUAGE ENGINE
// English and Kannada Support
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY = "scholarbridge_language";

    let currentLanguage = "en";

    let translations = {};

    let dictionaryLoaded = false;

    let observer = null;

    let translationScheduled = false;

    // Preserve original English text.

    const originalText = new WeakMap();

    const originalAttributes = new WeakMap();

    const ignoredTags = new Set([
        "SCRIPT",
        "STYLE",
        "NOSCRIPT",
        "CODE",
        "PRE",
        "TEXTAREA",
        "SVG"
    ]);


    // ======================================
    // 1. LOAD LANGUAGE PREFERENCE
    // ======================================

    function loadPreference() {

        try {

            const saved = localStorage.getItem(
                STORAGE_KEY
            );

            currentLanguage =
                saved === "kn" ? "kn" : "en";

        } catch (error) {

            currentLanguage = "en";

            console.warn(
                "Language storage unavailable."
            );
        }
    }


    // ======================================
    // 2. SAVE LANGUAGE PREFERENCE
    // ======================================

    function savePreference() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                currentLanguage
            );

        } catch (error) {

            console.warn(
                "Unable to save language preference."
            );
        }
    }


    // ======================================
    // 3. NORMALIZE TEXT
    // ======================================

    function normalize(text) {

        return String(text ?? "")

            .replace(/\s+/g, " ")

            .trim();
    }


    // ======================================
    // 4. TRANSLATE TEXT
    // ======================================

    function translate(text) {

        const key = normalize(text);

        if (currentLanguage !== "kn") {

            return text;
        }

        if (Object.prototype.hasOwnProperty.call(
            translations,
            key
        )) {

            return translations[key];
        }

        // Dynamic comparison counter.

        let match = key.match(
            /^(\d+) of (\d+) selected$/
        );

        if (match) {

            return `${match[2]} ರಲ್ಲಿ ${match[1]} ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ`;
        }

        // Dynamic scholarship record counter.

        match = key.match(
            /^(\d+) of (\d+) records found$/
        );

        if (match) {

            return `${match[2]} ರಲ್ಲಿ ${match[1]} ದಾಖಲೆಗಳು ಕಂಡುಬಂದಿವೆ`;
        }

        // Dynamic saved scholarship counter.

        match = key.match(
            /^(\d+) of (\d+) Saved Scholarships$/i
        );

        if (match) {

            return `${match[2]} ರಲ್ಲಿ ${match[1]} ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು`;
        }

        // Keep untranslated content unchanged.

        return text;
    }


    // ======================================
    // 5. CHECK IGNORED ELEMENTS
    // ======================================

    function shouldIgnore(element) {

        let current = element;

        while (current) {

            if (
                ignoredTags.has(current.tagName) ||

                current.hasAttribute(
                    "data-no-translate"
                ) ||

                current.getAttribute(
                    "contenteditable"
                ) === "true"
            ) {

                return true;
            }

            current = current.parentElement;
        }

        return false;
    }


    // ======================================
    // 6. TRANSLATE TEXT NODES
    // ======================================

    function translateTextNode(node) {

        const parent = node.parentElement;

        if (!parent || shouldIgnore(parent)) {

            return;
        }

        const currentText = node.nodeValue;

        if (!normalize(currentText)) {

            return;
        }

        // Preserve option values even if the
        // original option has no value attribute.

        if (
            parent.tagName === "OPTION" &&
            !parent.hasAttribute("value")
        ) {

            parent.setAttribute(
                "value",
                parent.value
            );
        }

        let record = originalText.get(node);

        // Detect changes made by other scripts.

        if (
            !record ||
            currentText !== record.lastRendered
        ) {

            record = {

                english: currentText,

                lastRendered: currentText
            };
        }

        const translated = translate(
            record.english
        );

        let output = record.english;

        if (
            currentLanguage === "kn" &&
            translated !== record.english
        ) {

            const leading =
                record.english.match(/^\s*/)[0];

            const trailing =
                record.english.match(/\s*$/)[0];

            output =
                leading +
                translated +
                trailing;
        }

        if (node.nodeValue !== output) {

            node.nodeValue = output;
        }

        record.lastRendered = output;

        originalText.set(node, record);
    }


    // ======================================
    // 7. TRANSLATE HTML ATTRIBUTES
    // ======================================

    function translateAttributes(element) {

        if (shouldIgnore(element)) {

            return;
        }

        const attributes = [
            "placeholder",
            "title",
            "aria-label"
        ];

        if (element.tagName === "OPTGROUP") {

            attributes.push("label");
        }

        let records =
            originalAttributes.get(element) || {};

        attributes.forEach(attribute => {

            if (!element.hasAttribute(attribute)) {

                return;
            }

            const current =
                element.getAttribute(attribute);

            let record = records[attribute];

            if (
                !record ||
                current !== record.lastRendered
            ) {

                record = {

                    english: current,

                    lastRendered: current
                };
            }

            const output = translate(
                record.english
            );

            if (current !== output) {

                element.setAttribute(
                    attribute,
                    output
                );
            }

            record.lastRendered = output;

            records[attribute] = record;
        });

        originalAttributes.set(
            element,
            records
        );
    }


    // ======================================
    // 8. APPLY LANGUAGE TO PAGE
    // ======================================

    function applyLanguage() {

        if (!dictionaryLoaded || !document.body) {

            return;
        }

        // Prevent translation changes from
        // repeatedly triggering the observer.

        if (observer) {

            observer.disconnect();
        }

        try {

            document.documentElement.lang =
                currentLanguage;

            const walker =
                document.createTreeWalker(

                    document.body,

                    NodeFilter.SHOW_TEXT
                );

            let node;

            while ((node = walker.nextNode())) {

                translateTextNode(node);
            }

            document.querySelectorAll(

                "[placeholder], " +
                "[title], " +
                "[aria-label], " +
                "optgroup"

            ).forEach(translateAttributes);

            updateLanguageSwitcher();

        } finally {

            observePage();
        }
    }


    // ======================================
    // 9. CHANGE LANGUAGE
    // ======================================

    function setLanguage(language) {

        if (
            language !== "en" &&
            language !== "kn"
        ) {

            return;
        }

        if (!dictionaryLoaded) {

            return;
        }

        currentLanguage = language;

        savePreference();

        applyLanguage();

        document.dispatchEvent(

            new CustomEvent(
                "scholarbridge:language-changed",

                {
                    detail: {
                        language: currentLanguage
                    }
                }
            )
        );

        console.log(

            "ScholarBridge language:",

            currentLanguage === "kn"
                ? "Kannada"
                : "English"
        );
    }


    // ======================================
    // 10. CREATE LANGUAGE SWITCHER
    // ======================================

    function createLanguageSwitcher() {

        if (document.getElementById(
            "scholarLanguageSwitcher"
        )) {

            return;
        }

        const switcher =
            document.createElement("div");

        switcher.id =
            "scholarLanguageSwitcher";

        switcher.className =
            "language-switcher";

        switcher.setAttribute(
            "data-no-translate",
            ""
        );

        switcher.setAttribute(
            "role",
            "group"
        );

        switcher.setAttribute(
            "aria-label",
            "Website language / ಜಾಲತಾಣದ ಭಾಷೆ"
        );

        switcher.innerHTML = `

            <span
                class="language-symbol"
                aria-hidden="true">

                🌐

            </span>

            <button
                type="button"
                class="language-btn"
                data-language="en"
                lang="en"
                aria-pressed="true"
                disabled>

                English

            </button>

            <button
                type="button"
                class="language-btn"
                data-language="kn"
                lang="kn"
                aria-pressed="false"
                disabled>

                ಕನ್ನಡ

            </button>
        `;

        const header = document.querySelector(

            ".explorer-nav, " +
            ".checker-nav, " +
            "header"

        );

        if (header) {

            header.appendChild(switcher);

        } else {

            switcher.classList.add(
                "language-floating"
            );

            document.body.appendChild(switcher);
        }

        switcher.addEventListener(

            "click",

            function (event) {

                const button =
                    event.target.closest(
                        "[data-language]"
                    );

                if (!button) {

                    return;
                }

                setLanguage(
                    button.dataset.language
                );
            }
        );
    }


    // ======================================
    // 11. UPDATE SWITCHER APPEARANCE
    // ======================================

    function updateLanguageSwitcher() {

        document.querySelectorAll(

            "#scholarLanguageSwitcher [data-language]"

        ).forEach(button => {

            const active =

                button.dataset.language ===
                currentLanguage;

            button.classList.toggle(
                "active-language",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

            button.disabled = !dictionaryLoaded;
        });
    }


    // ======================================
    // 12. OBSERVE DYNAMIC CONTENT
    // ======================================

    function observePage() {

        if (!observer) {

            observer = new MutationObserver(

                function () {

                    if (translationScheduled) {

                        return;
                    }

                    translationScheduled = true;

                    requestAnimationFrame(
                        function () {

                            translationScheduled = false;

                            applyLanguage();
                        }
                    );
                }
            );
        }

        observer.observe(document.body, {

            childList: true,

            subtree: true,

            characterData: true,

            attributes: true,

            attributeFilter: [
                "placeholder",
                "title",
                "aria-label",
                "label"
            ]
        });
    }


    // ======================================
    // 13. LOAD TRANSLATION DICTIONARY
    // ======================================

    async function loadDictionary() {

        try {

            const response = await fetch(

                "data/translations.json",

                {
                    cache: "no-store"
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Unable to load translations.json"
                );
            }

            const data = await response.json();

            if (
                !data ||
                typeof data !== "object" ||
                Array.isArray(data)
            ) {

                throw new Error(
                    "Invalid translation dictionary."
                );
            }

            translations = data;

            dictionaryLoaded = true;

            applyLanguage();

            console.log(

                "Translation dictionary loaded:",

                Object.keys(translations).length,

                "entries"
            );

        } catch (error) {

            dictionaryLoaded = false;

            console.error(

                "Language loading error:",

                error
            );

            updateLanguageSwitcher();
        }
    }


    // ======================================
    // 14. SYNCHRONIZE BROWSER TABS
    // ======================================

    window.addEventListener(

        "storage",

        function (event) {

            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {

                loadPreference();

                applyLanguage();
            }
        }
    );


    // ======================================
    // 15. PUBLIC LANGUAGE API
    // ======================================

    window.ScholarLanguage = {

        setLanguage,

        translate,

        getLanguage: function () {

            return currentLanguage;
        },

        refresh: applyLanguage
    };


    // ======================================
    // 16. INITIALIZE
    // ======================================

    async function initialize() {

        loadPreference();

        createLanguageSwitcher();

        await loadDictionary();

        if (dictionaryLoaded) {

            console.log(
                "ScholarBridge language engine loaded!"
            );
        }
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
