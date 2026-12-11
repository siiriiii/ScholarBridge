
/* ==========================================
   SCHOLARBRIDGE - PRIVACY POLICY ENGINE
   ========================================== */

(function () {

    "use strict";


    /* 1. CONFIGURATION */

    const POLICY_URL = "data/privacy.json";

    let policyData = null;

    let isLoading = false;

    let storageAvailable = true;

    let actionMessage = null;


    /* 2. STORAGE CONFIGURATION */

    const storageFeatures = [

        {
            key: "scholarbridge_bookmarks",
            type: "student",
            en: "Saved Scholarships",
            kn: "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು"
        },

        {
            key: "scholarbridge_comparison",
            type: "student",
            en: "Scholarship Comparisons",
            kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಹೋಲಿಕೆಗಳು"
        },

        {
            key: "scholarbridge_document_progress",
            type: "student",
            en: "Document Checklist",
            kn: "ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ"
        },

        {
            key: "scholarbridge_application_progress",
            type: "student",
            en: "Application Progress",
            kn: "ಅರ್ಜಿಯ ಪ್ರಗತಿ"
        },

        {
            key: "scholarbridge_language",
            type: "preference",
            en: "Language Preference",
            kn: "ಭಾಷೆಯ ಆದ್ಯತೆ"
        },

        {
            key: "scholarbridge_theme",
            type: "preference",
            en: "Theme Preference",
            kn: "ಥೀಮ್ ಆದ್ಯತೆ"
        },

        {
            key: "scholarbridge_accessibility",
            type: "preference",
            en: "Accessibility Preferences",
            kn: "ಪ್ರವೇಶಸೌಲಭ್ಯ ಆದ್ಯತೆಗಳು"
        }

    ];


    /* 3. HTML ELEMENTS */

    const get = id => document.getElementById(id);

    const policySections = get("privacySections");

    const contents = get("privacyContents");

    const loadingBox = get("privacyLoading");

    const errorBox = get("privacyError");

    const updatedDate = get("privacyUpdated");

    const storageRows = get("privacyStorageRows");

    const storedItems = get("privacyStoredItems");

    const storageSize = get("privacyStorageSize");

    const storageWarning = get("privacyStorageWarning");

    const clearButton = get("clearStudentData");

    const resetButton = get("resetPrivacyPreferences");

    const refreshButton = get("refreshPrivacyData");

    const printButton = get("printPrivacy");

    const messageBox = get("privacyActionMessage");

    if (!policySections || !storageRows) {
        return;
    }


    /* 4. KANNADA TRANSLATIONS */

    const kannada = {

        heroTag:
            "ಗೌಪ್ಯತೆ ಮತ್ತು ಪಾರದರ್ಶಕತೆ",

        heroTitle:
            "ಗೌಪ್ಯತಾ ನೀತಿ",

        heroDescription:
            "ನಿಮ್ಮ ಮಾಹಿತಿ. ನಿಮ್ಮ ಗೌಪ್ಯತೆ. ನಿಮ್ಮ ನಿಯಂತ್ರಣ.",

        lastUpdated:
            "ಕೊನೆಯ ನವೀಕರಣ:",

        printPolicy:
            "ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",

        accountTitle:
            "ಖಾತೆಯ ಅಗತ್ಯವಿಲ್ಲ",

        accountDescription:
            "ScholarBridge ಖಾತೆಯನ್ನು ರಚಿಸದೆ ವಿದ್ಯಾರ್ಥಿ ಪರಿಕರಗಳನ್ನು ಬಳಸಿ.",

        browserTitle:
            "ಬ್ರೌಸರ್ ಆಧಾರಿತ ಸಂಸ್ಕರಣೆ",

        browserDescription:
            "ಅರ್ಹತಾ ಲೆಕ್ಕಾಚಾರವನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ನಿರ್ವಹಿಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",

        controlTitle:
            "ನಿಮ್ಮ ಉಳಿಸಿದ ಮಾಹಿತಿಯನ್ನು ನಿಯಂತ್ರಿಸಿ",

        controlDescription:
            "ಕೆಳಗಿನ ಗೌಪ್ಯತಾ ನಿಯಂತ್ರಣಗಳ ಮೂಲಕ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಿದ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ.",

        contentsTitle:
            "ವಿಷಯಗಳ ಪಟ್ಟಿ",

        manageData:
            "ಬ್ರೌಸರ್ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ",

        noticeTitle:
            "ಪ್ರಮುಖ ಗೌಪ್ಯತಾ ಮಾಹಿತಿ",

        noticeDescription:
            "ScholarBridge ಸಂಪರ್ಕ ಫಾರ್ಮ್‌ಗಳ ಮೂಲಕ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು, ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬೇಡಿ.",

        loading:
            "ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",

        errorTitle:
            "ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",

        errorDescription:
            "ದಯವಿಟ್ಟು ನೀತಿಯನ್ನು ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ.",

        retry:
            "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",

        managerTitle:
            "ನಿಮ್ಮ ಬ್ರೌಸರ್ ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸಿ",

        managerDescription:
            "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ScholarBridge ಉಳಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತು ಅಳಿಸಿ. ಈ ನಿಯಂತ್ರಣಗಳು ಬಾಹ್ಯ ಸೇವೆಗಳಿಗೆ ಸಲ್ಲಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸುವುದಿಲ್ಲ.",

        storageUnavailable:
            "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಲಭ್ಯವಿಲ್ಲ. ನಿಮ್ಮ ಬ್ರೌಸರ್ ಗೌಪ್ಯತಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

        storedItems:
            "ಗುರುತಿಸಲಾದ ಸಂಗ್ರಹಣಾ ನಮೂದುಗಳು",

        storageSize:
            "ಅಂದಾಜು ಸಂಗ್ರಹಣಾ ಗಾತ್ರ",

        feature:
            "ವೈಶಿಷ್ಟ್ಯ",

        status:
            "ಸ್ಥಿತಿ",

        size:
            "ಗಾತ್ರ",

        refreshData:
            "ಮಾಹಿತಿಯನ್ನು ನವೀಕರಿಸಿ",

        clearStudentData:
            "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸಿ",

        resetPreferences:
            "ವೆಬ್‌ಸೈಟ್ ಆದ್ಯತೆಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",

        dataNote:
            "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿ ಮಾಹಿತಿಯನ್ನು ಅಳಿಸುವುದರಿಂದ ಬುಕ್‌ಮಾರ್ಕ್‌ಗಳು, ಹೋಲಿಕೆಗಳು ಮತ್ತು ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯ ಪ್ರಗತಿ ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಅಳಿಯುತ್ತದೆ. ಈ ಕ್ರಿಯೆಯನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",

        externalTitle:
            "ಬಾಹ್ಯ ಗೌಪ್ಯತಾ ಸಂಪನ್ಮೂಲಗಳು",

        externalDescription:
            "ಬಾಹ್ಯ ಸೇವೆಗಳು ತಮ್ಮದೇ ಆದ ಗೌಪ್ಯತಾ ನೀತಿಗಳು ಮತ್ತು ನಿಯಮಗಳ ಅಡಿಯಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ.",

        formspreePolicy:
            "Formspree ಗೌಪ್ಯತಾ ನೀತಿ",

        nspPortal:
            "ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",

        sspPortal:
            "ಕರ್ನಾಟಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",

        ctaTitle:
            "ನಿಮ್ಮ ಗೌಪ್ಯತೆಯ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",

        ctaDescription:
            "ಗೌಪ್ಯತೆಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಶ್ನೆಗಳು, ತಿದ್ದುಪಡಿಗಳು ಅಥವಾ ನಿಮ್ಮ ಮಾಹಿತಿಯ ಕುರಿತು ವಿನಂತಿಗಳಿಗಾಗಿ ScholarBridge ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",

        contactUs:
            "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",

        visitFaq:
            "ಪ್ರಶ್ನೋತ್ತರ ಪುಟಕ್ಕೆ ಭೇಟಿ ನೀಡಿ",

        footerText:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    /* 5. DYNAMIC MESSAGES */

    const messages = {

        en: {

            present: "Stored",

            absent: "Not Stored",

            unavailable: "Unavailable",

            contentsLabel: "Privacy policy contents",

            tableLabel: "Browser storage details",

            confirmClear:
                "Remove saved scholarships, comparisons, document checklist progress and application progress from this browser? This cannot be undone.",

            confirmReset:
                "Reset your language, theme and accessibility preferences? Your saved scholarships and checklist progress will not be removed.",

            cleared:
                "Saved student data has been removed from this browser.",

            reset:
                "Website preferences have been reset.",

            refreshed:
                "Browser storage information refreshed.",

            storageError:
                "Unable to access or modify browser storage.",

            printError:
                "Please wait until the privacy policy has loaded.",

            noData:
                "No recognised saved student data was found."

        },

        kn: {

            present: "ಸಂಗ್ರಹಿಸಲಾಗಿದೆ",

            absent: "ಸಂಗ್ರಹಿಸಲಾಗಿಲ್ಲ",

            unavailable: "ಲಭ್ಯವಿಲ್ಲ",

            contentsLabel: "ಗೌಪ್ಯತಾ ನೀತಿಯ ವಿಷಯಗಳು",

            tableLabel: "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯ ವಿವರಗಳು",

            confirmClear:
                "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಹೋಲಿಕೆಗಳು ಮತ್ತು ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯ ಪ್ರಗತಿಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಅಳಿಸಬೇಕೇ? ಈ ಕ್ರಿಯೆಯನ್ನು ಹಿಂತಿರುಗಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",

            confirmReset:
                "ಭಾಷೆ, ಥೀಮ್ ಮತ್ತು ಪ್ರವೇಶಸೌಲಭ್ಯ ಆದ್ಯತೆಗಳನ್ನು ಮರುಹೊಂದಿಸಬೇಕೇ? ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯ ಪ್ರಗತಿ ಅಳಿಯುವುದಿಲ್ಲ.",

            cleared:
                "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿ ಮಾಹಿತಿಯನ್ನು ಈ ಬ್ರೌಸರ್‌ನಿಂದ ಅಳಿಸಲಾಗಿದೆ.",

            reset:
                "ವೆಬ್‌ಸೈಟ್ ಆದ್ಯತೆಗಳನ್ನು ಮರುಹೊಂದಿಸಲಾಗಿದೆ.",

            refreshed:
                "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯ ಮಾಹಿತಿಯನ್ನು ನವೀಕರಿಸಲಾಗಿದೆ.",

            storageError:
                "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಪ್ರವೇಶಿಸಲು ಅಥವಾ ಬದಲಾಯಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

            printError:
                "ಗೌಪ್ಯತಾ ನೀತಿ ಲೋಡ್ ಆಗುವವರೆಗೆ ಕಾಯಿರಿ.",

            noData:
                "ಗುರುತಿಸಲಾದ ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ."

        }

    };


    /* 6. PRESERVE ORIGINAL ENGLISH */

    const translationElements = Array.from(

        document.querySelectorAll("[data-privacy-key]")

    );

    const originalEnglish = new WeakMap();

    translationElements.forEach(element => {

        originalEnglish.set(

            element,

            element.textContent.trim().replace(/\s+/g, " ")

        );

        element.setAttribute("data-no-translate", "");

    });


    /* 7. LANGUAGE HELPERS */

    function getLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage
                === "function"
        ) {

            return window.ScholarLanguage.getLanguage()
                === "kn" ? "kn" : "en";

        }

        return document.documentElement.lang === "kn"
            ? "kn"
            : "en";

    }


    function getMessages() {

        return messages[getLanguage()];

    }


    function localize(value) {

        return value[getLanguage()] || value.en;

    }


    /* 8. POLICY DATABASE VALIDATION */

    function validatePolicy(data) {

        if (
            !data ||
            typeof data.lastUpdated !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated) ||
            Number.isNaN(
                Date.parse(data.lastUpdated + "T00:00:00Z")
            ) ||
            !Array.isArray(data.sections) ||
            data.sections.length === 0
        ) {

            throw new Error("Invalid privacy policy data.");

        }

        const ids = new Set();

        data.sections.forEach(section => {

            if (
                !section ||
                typeof section.id !== "string" ||
                !/^[a-z0-9-]+$/.test(section.id) ||
                ids.has(section.id)
            ) {

                throw new Error(
                    "Invalid or duplicate policy section ID."
                );

            }

            ids.add(section.id);

            ["en", "kn"].forEach(language => {

                if (
                    !section.title ||
                    typeof section.title[language] !== "string" ||
                    !section.title[language].trim() ||
                    !section.paragraphs ||
                    !Array.isArray(section.paragraphs[language]) ||
                    section.paragraphs[language].length === 0 ||
                    !section.paragraphs[language].every(
                        text =>
                            typeof text === "string" &&
                            text.trim().length > 0
                    )
                ) {

                    throw new Error(
                        "Missing policy translation: " +
                        section.id
                    );

                }

                if (
                    section.bullets &&
                    (
                        !Array.isArray(section.bullets[language]) ||
                        !section.bullets[language].every(
                            text => typeof text === "string"
                        )
                    )
                ) {

                    throw new Error(
                        "Invalid policy bullet points."
                    );

                }

            });

        });

        return data;

    }


    /* 9. LOAD PRIVACY POLICY */

    async function loadPolicy() {

        if (isLoading) {
            return;
        }

        isLoading = true;

        policyData = null;

        loadingBox.hidden = false;

        errorBox.hidden = true;

        printButton.disabled = true;

        policySections.replaceChildren();

        contents.replaceChildren();


        try {

            const response = await fetch(

                POLICY_URL,

                {
                    cache: "no-store"
                }

            );

            if (!response.ok) {

                throw new Error(
                    "Privacy policy HTTP error: " +
                    response.status
                );

            }

            const data = await response.json();

            policyData = validatePolicy(data);

            renderPolicy();

            loadingBox.hidden = true;

            printButton.disabled = false;

            console.log(
                "ScholarBridge privacy policy loaded successfully!"
            );

            console.log(
                "Privacy policy sections:",
                policyData.sections.length
            );

            console.log(
                "Policy last updated:",
                policyData.lastUpdated
            );

        } catch (error) {

            policyData = null;

            loadingBox.hidden = true;

            errorBox.hidden = false;

            console.error(
                "Privacy policy error:",
                error
            );

        } finally {

            isLoading = false;

        }

    }


    /* 10. FORMAT POLICY DATE */

    function renderDate() {

        if (!policyData) {
            return;
        }

        const locale = getLanguage() === "kn"

            ? "kn-IN"

            : "en-IN";

        const date = new Date(

            policyData.lastUpdated + "T00:00:00Z"

        );

        updatedDate.dateTime =
            policyData.lastUpdated;

        updatedDate.textContent =

            new Intl.DateTimeFormat(locale, {

                day: "numeric",

                month: "long",

                year: "numeric",

                timeZone: "UTC"

            }).format(date);

    }


    /* 11. RENDER POLICY SECTIONS */

    function renderPolicy() {

        if (!policyData) {
            return;
        }

        const fragment =
            document.createDocumentFragment();

        const contentsFragment =
            document.createDocumentFragment();

        const language = getLanguage();


        policyData.sections.forEach((item, index) => {

            const section =
                document.createElement("section");

            section.className = "privacy-card";

            section.id = "policy-" + item.id;


            const headingWrapper =
                document.createElement("div");

            headingWrapper.className =
                "privacy-section-heading";


            const number =
                document.createElement("span");

            number.className =
                "privacy-section-number";

            number.textContent = index + 1;

            number.setAttribute(
                "aria-hidden",
                "true"
            );


            const heading =
                document.createElement("h2");

            heading.id =
                section.id + "-heading";

            heading.textContent =
                localize(item.title);

            section.setAttribute(
                "aria-labelledby",
                heading.id
            );

            headingWrapper.append(
                number,
                heading
            );

            section.appendChild(headingWrapper);


            item.paragraphs[language].forEach(text => {

                const paragraph =
                    document.createElement("p");

                paragraph.textContent = text;

                section.appendChild(paragraph);

            });


            if (
                item.bullets &&
                item.bullets[language].length > 0
            ) {

                const list =
                    document.createElement("ul");

                item.bullets[language].forEach(text => {

                    const listItem =
                        document.createElement("li");

                    listItem.textContent = text;

                    list.appendChild(listItem);

                });

                section.appendChild(list);

            }


            const link =
                document.createElement("a");

            link.className =
                "privacy-contents-link";

            link.href = "#" + section.id;

            link.textContent =

                (index + 1) +
                ". " +
                localize(item.title);


            contentsFragment.appendChild(link);

            fragment.appendChild(section);

        });


        policySections.replaceChildren(fragment);

        contents.replaceChildren(contentsFragment);

        renderDate();

    }


    /* 12. ESTIMATE STORAGE SIZE */

    function estimateBytes(key, value) {

        if (value === null) {
            return 0;
        }

        // Approximate UTF-16 size of key and value.
        // Browser quota accounting may differ.

        return (key.length + value.length) * 2;

    }


    function formatBytes(bytes) {

        if (bytes < 1024) {

            return bytes + " B";

        }

        return (bytes / 1024).toFixed(2) + " KB";

    }


    /* 13. READ RECOGNISED STORAGE */

    function getStorageSummary() {

        return storageFeatures.map(feature => {

            const value =
                localStorage.getItem(feature.key);

            return {

                key: feature.key,

                type: feature.type,

                en: feature.en,

                kn: feature.kn,

                present: value !== null,

                bytes: estimateBytes(
                    feature.key,
                    value
                )

            };

        });

    }


    /* 14. DISPLAY STORAGE INFORMATION */

    function renderStorage() {

        const labels = getMessages();

        const language = getLanguage();

        const fragment =
            document.createDocumentFragment();


        try {

            const records = getStorageSummary();

            storageAvailable = true;

            storageWarning.hidden = true;

            const presentRecords = records.filter(

                record => record.present

            );

            const totalBytes = records.reduce(

                (total, record) =>
                    total + record.bytes,

                0

            );

            storedItems.textContent =
                presentRecords.length;

            storageSize.textContent =
                formatBytes(totalBytes);


            records.forEach(record => {

                const row =
                    document.createElement("tr");

                const featureCell =
                    document.createElement("td");

                featureCell.textContent =
                    record[language];


                const statusCell =
                    document.createElement("td");

                const status =
                    document.createElement("span");

                status.className =

                    "privacy-storage-status " +

                    (record.present
                        ? "present"
                        : "absent");

                status.textContent =

                    record.present

                        ? labels.present

                        : labels.absent;

                statusCell.appendChild(status);


                const sizeCell =
                    document.createElement("td");

                sizeCell.textContent =
                    formatBytes(record.bytes);


                row.append(

                    featureCell,

                    statusCell,

                    sizeCell

                );

                fragment.appendChild(row);

            });


            clearButton.disabled =

                !records.some(record =>

                    record.type === "student" &&
                    record.present

                );


            resetButton.disabled =

                !records.some(record =>

                    record.type === "preference" &&
                    record.present

                );


            storageRows.replaceChildren(fragment);


        } catch (error) {

            storageAvailable = false;

            storageWarning.hidden = false;

            storedItems.textContent = "—";

            storageSize.textContent = "—";

            storageRows.replaceChildren();

            clearButton.disabled = true;

            resetButton.disabled = true;

            console.warn(
                "Browser storage unavailable:",
                error
            );

        }

    }


    /* 15. STATUS MESSAGES */

    function showMessage(key, isError = false) {

        actionMessage = {

            key: key,

            error: isError

        };

        messageBox.textContent =
            getMessages()[key];

        messageBox.classList.toggle(
            "error",
            isError
        );

        messageBox.hidden = false;

    }


    /* 16. REMOVE SPECIFIC STORAGE KEYS */

    function removeStorageByType(type) {

        const features = storageFeatures.filter(

            feature => feature.type === type

        );

        features.forEach(feature => {

            localStorage.removeItem(feature.key);

        });

        // Confirm the selected keys are absent.

        const removed = features.every(feature =>

            localStorage.getItem(feature.key) === null

        );

        if (!removed) {

            throw new Error(
                "Unable to remove all selected entries."
            );

        }

    }


    /* 17. CLEAR SAVED STUDENT DATA */

    function clearStudentData() {

        if (!storageAvailable) {

            showMessage("storageError", true);

            return;

        }


        try {

            const hasStudentData =
                getStorageSummary().some(record =>

                    record.type === "student" &&
                    record.present

                );

            if (!hasStudentData) {

                showMessage("noData");

                return;

            }


            const confirmed = window.confirm(

                getMessages().confirmClear

            );

            if (!confirmed) {
                return;
            }


            removeStorageByType("student");

            // Reload to clear in-memory bookmark
            // and comparison selections as well.

            const url = new URL(window.location.href);

            url.searchParams.set(
                "privacyAction",
                "cleared"
            );

            url.hash = "privacyDataManager";

            window.location.replace(url.href);


        } catch (error) {

            renderStorage();

            showMessage("storageError", true);

            console.error(
                "Unable to clear student data:",
                error
            );

        }

    }


    /* 18. RESET WEBSITE PREFERENCES */

    function resetPreferences() {

        if (!storageAvailable) {

            showMessage("storageError", true);

            return;

        }

        const confirmed = window.confirm(

            getMessages().confirmReset

        );

        if (!confirmed) {
            return;
        }


        try {

            removeStorageByType("preference");

            // Reload so the existing language, theme
            // and accessibility engines use defaults.

            const url = new URL(window.location.href);

            url.searchParams.set(
                "privacyAction",
                "reset"
            );

            url.hash = "privacyDataManager";

            window.location.replace(url.href);


        } catch (error) {

            renderStorage();

            showMessage("storageError", true);

            console.error(
                "Unable to reset preferences:",
                error
            );

        }

    }


    /* 19. SHOW MESSAGE AFTER RELOAD */

    function restoreActionMessage() {

        const url = new URL(window.location.href);

        const action =
            url.searchParams.get("privacyAction");

        if (!action) {
            return;
        }


        try {

            const records = getStorageSummary();

            if (
                action === "cleared" &&
                !records.some(record =>

                    record.type === "student" &&
                    record.present

                )
            ) {

                showMessage("cleared");

            } else if (action === "cleared") {

                showMessage("storageError", true);

            } else if (action === "reset") {

                showMessage("reset");

            }

        } catch (error) {

            showMessage("storageError", true);

        }


        url.searchParams.delete("privacyAction");

        history.replaceState(

            null,

            "",

            url.pathname + url.search + url.hash

        );

    }


    /* 20. APPLY LANGUAGE TRANSLATIONS */

    function applyTranslations() {

        const language = getLanguage();

        translationElements.forEach(element => {

            const key =
                element.dataset.privacyKey;

            const text = language === "kn"

                ? kannada[key] ||
                  originalEnglish.get(element)

                : originalEnglish.get(element);


            if (element.textContent !== text) {

                element.textContent = text;

            }

        });


        document.title = language === "kn"

            ? "ಗೌಪ್ಯತಾ ನೀತಿ | ScholarBridge"

            : "Privacy Policy | ScholarBridge";


        get("privacyContentsNav").setAttribute(

            "aria-label",

            getMessages().contentsLabel

        );

        document.querySelector(
            ".privacy-table-wrapper"
        ).setAttribute(

            "aria-label",

            getMessages().tableLabel

        );


        renderPolicy();

        renderStorage();


        if (actionMessage) {

            showMessage(

                actionMessage.key,

                actionMessage.error

            );

        }

    }


    /* 21. PRINT POLICY */

    function printPolicy() {

        if (!policyData) {

            window.alert(
                getMessages().printError
            );

            return;

        }

        window.print();

    }


    /* 22. EVENT LISTENERS */

    function initializeEvents() {

        refreshButton.addEventListener(

            "click",

            function () {

                renderStorage();

                if (storageAvailable) {

                    showMessage("refreshed");

                } else {

                    showMessage(
                        "storageError",
                        true
                    );

                }

            }

        );


        clearButton.addEventListener(

            "click",

            clearStudentData

        );


        resetButton.addEventListener(

            "click",

            resetPreferences

        );


        printButton.addEventListener(

            "click",

            printPolicy

        );


        get("retryPrivacy").addEventListener(

            "click",

            loadPolicy

        );


        document.addEventListener(

            "scholarbridge:language-changed",

            applyTranslations

        );


        let previousLanguage = getLanguage();

        const observer = new MutationObserver(

            function () {

                const currentLanguage =
                    getLanguage();

                if (
                    currentLanguage !== previousLanguage
                ) {

                    previousLanguage =
                        currentLanguage;

                    applyTranslations();

                }

            }

        );

        observer.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );


        window.addEventListener(

            "storage",

            function (event) {

                if (
                    event.key === null ||
                    storageFeatures.some(feature =>

                        feature.key === event.key

                    )
                ) {

                    renderStorage();

                }

            }

        );


        window.addEventListener(

            "focus",

            renderStorage

        );


        document.addEventListener(

            "scholarbridge:bookmarks-changed",

            renderStorage

        );


        document.addEventListener(

            "scholarbridge:theme-changed",

            renderStorage

        );


        contents.addEventListener(

            "click",

            function (event) {

                const link = event.target.closest("a");

                if (!link) {
                    return;
                }

                contents.querySelectorAll("a")
                    .forEach(item => {

                        item.classList.toggle(

                            "active",

                            item === link

                        );

                    });

            }

        );

    }


    /* 23. PUBLIC PRIVACY API */

    window.ScholarPrivacy = {

        getSectionCount: function () {

            return policyData

                ? policyData.sections.length

                : 0;

        },

        getStorageSummary: getStorageSummary,

        refreshStorage: renderStorage,

        clearStudentData: clearStudentData,

        resetPreferences: resetPreferences,

        printPolicy: printPolicy,

        reloadPolicy: loadPolicy

    };


    /* 24. INITIALIZATION */

    function initialize() {

        const year = get("year");

        if (year) {

            year.textContent =
                new Date().getFullYear();

        }

        initializeEvents();

        applyTranslations();

        restoreActionMessage();

        loadPolicy();

        console.log(
            "ScholarBridge privacy engine initialized!"
        );

        console.log(
            "Recognised browser storage keys:",
            storageFeatures.length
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
