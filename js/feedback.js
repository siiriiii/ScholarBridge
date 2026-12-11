
/* ==========================================
   SCHOLARBRIDGE - FEEDBACK ENGINE
   ========================================== */

(function () {

    "use strict";


    /* ======================================
       1. CONFIGURATION
       ====================================== */

    const CONFIG = {

        // Replace this after creating your Formspree form.

        endpoint: "https://formspree.io/f/mwlblqge",

        database: "data/scholarships.json",

        draftKey: "scholarbridge_feedback_draft",

        timeout: 20000

    };

    const get = id => document.getElementById(id);

    const form = get("feedbackForm");

    if (!form) {
        return;
    }

    const category = get("feedbackCategory");
    const scholarship = get("feedbackScholarship");
    const scholarshipName = get("feedbackScholarshipName");
    const affectedPage = get("feedbackAffectedPage");
    const subject = get("feedbackSubject");
    const message = get("feedbackMessage");
    const reference = get("feedbackReference");
    const email = get("feedbackEmail");
    const consent = get("feedbackConsent");
    const submitButton = get("submitFeedback");

    let database = [];
    let databaseLoaded = false;
    let submitting = false;
    let ready = false;
    let lastStatus = null;

    const scholarshipCategories = new Set([

        "scholarship_error",
        "eligibility_error",
        "deadline_error",
        "broken_link"

    ]);


    /* ======================================
       2. KANNADA TRANSLATIONS
       ====================================== */

    const kannada = {

        tag: "ನಿಮ್ಮ ಅಭಿಪ್ರಾಯ ಮುಖ್ಯ",

        title: "ScholarBridge ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ",

        subtitle: "ದೋಷಗಳನ್ನು ವರದಿ ಮಾಡಿ, ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಸೂಚಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",

        errorTitle: "ವಿದ್ಯಾರ್ಥಿವೇತನ ದೋಷವನ್ನು ವರದಿ ಮಾಡಿ",

        errorText: "ತಪ್ಪಾದ ಅಥವಾ ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ.",

        suggestTitle: "ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಸೂಚಿಸಿ",

        suggestText: "ಹೆಚ್ಚಿನ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡಿ.",

        technicalTitle: "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ",

        technicalText: "ವೆಬ್‌ಸೈಟ್ ದೋಷಗಳು ಮತ್ತು ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಸಮಸ್ಯೆಗಳು.",

        ideaTitle: "ನಿಮ್ಮ ಆಲೋಚನೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ",

        ideaText: "ಹೊಸ ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಸುಧಾರಣೆಗಳನ್ನು ಸೂಚಿಸಿ.",

        privacyTitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಿ",

        privacyText: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯಲ್ಲಿ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಬೇಡಿ.",

        formTitle: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",

        formIntro: "* ಗುರುತಿಸಲಾದ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯವಾಗಿವೆ.",

        configNotice: "ಆನ್‌ಲೈನ್ ಸಲ್ಲಿಕೆಯನ್ನು ಸಂರಚಿಸಲಾಗಿಲ್ಲ. ನೀವು ಕರಡನ್ನು ಉಳಿಸಬಹುದು ಅಥವಾ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.",

        draftFound: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ಪ್ರತಿಕ್ರಿಯೆಯ ಕರಡು ಲಭ್ಯವಿದೆ.",

        restoreDraft: "ಕರಡನ್ನು ಮರುಸ್ಥಾಪಿಸಿ",

        deleteDraft: "ಕರಡನ್ನು ಅಳಿಸಿ",

        categoryLabel: "ಪ್ರತಿಕ್ರಿಯೆಯ ವರ್ಗ *",

        selectCategory: "ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        categoryError: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ದೋಷ",

        categoryEligibility: "ತಪ್ಪಾದ ಅರ್ಹತಾ ನಿಯಮಗಳು",

        categoryDeadline: "ಹಳೆಯ ಅಂತಿಮ ದಿನಾಂಕ",

        categoryLink: "ಕಾರ್ಯನಿರ್ವಹಿಸದ ಅಧಿಕೃತ ಲಿಂಕ್",

        categoryNew: "ಹೊಸ ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಸೂಚಿಸಿ",

        categoryTechnical: "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆ",

        categoryFeature: "ವೈಶಿಷ್ಟ್ಯದ ಸಲಹೆ",

        categoryGeneral: "ಸಾಮಾನ್ಯ ಪ್ರತಿಕ್ರಿಯೆ",

        scholarshipLabel: "ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಆಯ್ಕೆಮಾಡಿ *",

        selectScholarship: "ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        otherScholarship: "ಇತರೆ / ಪಟ್ಟಿಯಲ್ಲಿ ಇಲ್ಲ",

        nameLabel: "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರು *",

        namePlaceholder: "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",

        pageLabel: "ಸಮಸ್ಯೆಯಿರುವ ವೆಬ್‌ಸೈಟ್ ಪುಟ *",

        selectPage: "ಪುಟವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        subjectLabel: "ವಿಷಯ *",

        subjectPlaceholder: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ವಿವರಿಸಿ",

        messageLabel: "ವಿವರವಾದ ವಿವರಣೆ *",

        messagePlaceholder: "ಸಮಸ್ಯೆ ಅಥವಾ ಸಲಹೆಯನ್ನು ವಿವರವಾಗಿ ತಿಳಿಸಿ...",

        messageHint: "ಕನಿಷ್ಠ 20 ಅಕ್ಷರಗಳು.",

        referenceLabel: "ಅಧಿಕೃತ ಉಲ್ಲೇಖ URL (ಐಚ್ಛಿಕ)",

        referenceHint: "ಲಭ್ಯವಿದ್ದರೆ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆ ಅಥವಾ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಲಿಂಕ್ ನೀಡಿ.",

        emailLabel: "ಇಮೇಲ್ ವಿಳಾಸ (ಐಚ್ಛಿಕ)",

        emailHint: "ಈ ಪ್ರತಿಕ್ರಿಯೆಯ ಕುರಿತು ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಲು ಬಯಸಿದರೆ ಮಾತ್ರ ಇಮೇಲ್ ನೀಡಿ.",

        ratingLabel: "ನಿಮ್ಮ ಅನುಭವವನ್ನು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ (ಐಚ್ಛಿಕ)",

        clearRating: "ಮೌಲ್ಯಮಾಪನವನ್ನು ತೆರವುಗೊಳಿಸಿ",

        consentText: "ನನ್ನ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ScholarBridge ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ ಮತ್ತು ಬಾಹ್ಯ ಫಾರ್ಮ್ ಸಲ್ಲಿಕೆ ಸೇವೆಯ ಮೂಲಕ ಸಂಸ್ಕರಿಸಬಹುದು ಎಂದು ನಾನು ಅರ್ಥಮಾಡಿಕೊಂಡಿದ್ದೇನೆ.",

        privacyLink: "ಗೌಪ್ಯತಾ ನೀತಿ",

        termsLink: "ಬಳಕೆಯ ನಿಯಮಗಳು",

        submit: "ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",

        saveDraft: "ಕರಡನ್ನು ಉಳಿಸಿ",

        download: "ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",

        reset: "ಫಾರ್ಮ್ ಮರುಹೊಂದಿಸಿ",

        successTitle: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!",

        successText: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪರಿಶೀಲನೆಗಾಗಿ ಸಲ್ಲಿಕೆ ಸೇವೆಯು ಸ್ವೀಕರಿಸಿದೆ.",

        referenceId: "ಪ್ರತಿಕ್ರಿಯೆ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ",

        successNote: "ಭವಿಷ್ಯದ ಸಂಪರ್ಕಕ್ಕಾಗಿ ಈ ಉಲ್ಲೇಖ ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿಕೊಳ್ಳಿ. ಇದು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಸಂಖ್ಯೆ ಅಲ್ಲ.",

        newFeedback: "ಮತ್ತೊಂದು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",

        processTitle: "ಮುಂದೆ ಏನಾಗುತ್ತದೆ?",

        process1Title: "ಪ್ರತಿಕ್ರಿಯೆ ಸ್ವೀಕಾರ",

        process1Text: "ನಿಮ್ಮ ವರದಿಯನ್ನು ಸಂರಚಿಸಲಾದ ಸಲ್ಲಿಕೆ ಸೇವೆಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.",

        process2Title: "ತಂಡದ ಪರಿಶೀಲನೆ",

        process2Text: "ನಮ್ಮ ತಂಡ ವರದಿ ಮಾಡಿದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತದೆ.",

        process3Title: "ಅಧಿಕೃತ ಪರಿಶೀಲನೆ",

        process3Text: "ವಿದ್ಯಾರ್ಥಿವೇತನ ತಿದ್ದುಪಡಿಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",

        process4Title: "ವೇದಿಕೆಯ ಸುಧಾರಣೆ",

        process4Text: "ಪರಿಶೀಲಿಸಿದ ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ಉಪಯುಕ್ತ ಸುಧಾರಣೆಗಳನ್ನು ಅಳವಡಿಸಬಹುದು.",

        tipsTitle: "ಉಪಯುಕ್ತ ಪ್ರತಿಕ್ರಿಯೆಗಾಗಿ ಸಲಹೆಗಳು",

        tip1: "ಸರಿಯಾದ ಪ್ರತಿಕ್ರಿಯೆ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

        tip2: "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರನ್ನು ಸೇರಿಸಿ.",

        tip3: "ತಪ್ಪಾದ ಮಾಹಿತಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಿ.",

        tip4: "ಲಭ್ಯವಿದ್ದರೆ ಅಧಿಕೃತ ಉಲ್ಲೇಖವನ್ನು ಸೇರಿಸಿ.",

        tip5: "ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",

        helpTitle: "ಹೆಚ್ಚಿನ ಸಹಾಯ ಬೇಕೇ?",

        helpText: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು ಅಥವಾ ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನಮ್ಮ ಸಹಾಯ ಪುಟಗಳಿಗೆ ಭೇಟಿ ನೀಡಿ.",

        contactLink: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",

        faqLink: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",

        guideLink: "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ",

        disclaimerLink: "ಹಕ್ಕು ನಿರಾಕರಣೆ"

    };


    /* ======================================
       3. LANGUAGE HELPERS
       ====================================== */

    const textElements = Array.from(

        document.querySelectorAll("[data-feedback-key]")

    );

    const placeholderElements = Array.from(

        document.querySelectorAll("[data-feedback-placeholder]")

    );

    const originalEnglish = new WeakMap();
    const originalPlaceholders = new WeakMap();

    textElements.forEach(element => {

        originalEnglish.set(

            element,

            element.textContent.trim().replace(/\s+/g, " ")

        );

    });

    placeholderElements.forEach(element => {

        originalPlaceholders.set(
            element,
            element.placeholder
        );

    });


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
            ? "kn" : "en";

    }


    function tr(en, kn) {

        return getLanguage() === "kn" ? kn : en;

    }


    function applyTranslations() {

        const language = getLanguage();

        textElements.forEach(element => {

            const key = element.dataset.feedbackKey;

            const text = language === "kn"

                ? kannada[key] || originalEnglish.get(element)

                : originalEnglish.get(element);

            if (element.textContent !== text) {

                element.textContent = text;

            }

        });

        placeholderElements.forEach(element => {

            const key =
                element.dataset.feedbackPlaceholder;

            element.placeholder = language === "kn"

                ? kannada[key] ||
                  originalPlaceholders.get(element)

                : originalPlaceholders.get(element);

        });

        document.title = tr(

            "Feedback | ScholarBridge",

            "ಪ್ರತಿಕ್ರಿಯೆ | ScholarBridge"

        );

        document.querySelectorAll("[data-rating-label]")

            .forEach(label => {

                const value = label.dataset.ratingLabel;

                label.setAttribute(

                    "aria-label",

                    tr(
                        value + " star rating",
                        value + " ನಕ್ಷತ್ರಗಳ ಮೌಲ್ಯಮಾಪನ"
                    )

                );

            });

        updateRating();
        updateDatabaseStatus();
        updateSubmitButton();

        if (lastStatus) {

            showStatus(
                lastStatus.en,
                lastStatus.kn,
                lastStatus.type,
                false
            );

        }

    }


    /* ======================================
       4. LOAD SCHOLARSHIP DATABASE
       ====================================== */

    async function loadScholarships() {

        try {

            const response = await fetch(

                CONFIG.database,

                { cache: "no-store" }

            );

            if (!response.ok) {

                throw new Error(
                    "Database request failed."
                );

            }

            const data = await response.json();

            if (!Array.isArray(data)) {

                throw new Error(
                    "Invalid scholarship database."
                );

            }

            const unique = new Map();

            data.forEach(item => {

                if (
                    item &&
                    typeof item.id === "string" &&
                    typeof item.name === "string" &&
                    item.id &&
                    item.id !== "other" &&
                    item.name.trim()
                ) {

                    unique.set(item.id, item);

                }

            });

            database = Array.from(unique.values());

            database.sort((a, b) =>

                a.name.localeCompare(b.name)

            );

            const fragment =
                document.createDocumentFragment();

            database.forEach(item => {

                const option =
                    document.createElement("option");

                option.value = item.id;
                option.textContent = item.name;

                option.dataset.databaseOption = "true";

                fragment.appendChild(option);

            });

            scholarship.querySelectorAll(
                "[data-database-option]"
            ).forEach(option => option.remove());

            scholarship.insertBefore(

                fragment,

                scholarship.querySelector(
                    'option[value="other"]'
                )

            );

            databaseLoaded = true;

            console.log(

                "Feedback scholarship database loaded:",

                database.length

            );

        } catch (error) {

            databaseLoaded = false;

            console.warn(

                "Feedback database unavailable:",

                error

            );

        }

        updateDatabaseStatus();

    }


    function updateDatabaseStatus() {

        get("feedbackDatabaseStatus").textContent =

            databaseLoaded

                ? tr(

                    database.length +
                    " scholarship records available.",

                    database.length +
                    " ವಿದ್ಯಾರ್ಥಿವೇತನ ದಾಖಲೆಗಳು ಲಭ್ಯವಿವೆ."

                )

                : tr(

                    "Scholarship list unavailable. Select Other and enter the name manually.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಟ್ಟಿ ಲಭ್ಯವಿಲ್ಲ. ಇತರೆ ಆಯ್ಕೆಮಾಡಿ ಮತ್ತು ಹೆಸರನ್ನು ನಮೂದಿಸಿ."

                );

    }


    /* ======================================
       5. DYNAMIC FORM FIELDS
       ====================================== */

    function setField(groupId, field, visible, required) {

        get(groupId).hidden = !visible;

        field.disabled = !visible;

        field.required = visible && required;

        if (!visible) {

            field.setCustomValidity("");

        }

    }


    function updateFields() {

        const selectedCategory = category.value;

        const needsScholarship =

            scholarshipCategories.has(
                selectedCategory
            );

        const needsName =

            selectedCategory === "new_scholarship" ||

            (
                needsScholarship &&
                scholarship.value === "other"
            );

        const needsPage =

            selectedCategory === "technical_issue";

        setField(

            "feedbackScholarshipGroup",

            scholarship,

            needsScholarship,

            true

        );

        setField(

            "feedbackNameGroup",

            scholarshipName,

            needsName,

            true

        );

        setField(

            "feedbackPageGroup",

            affectedPage,

            needsPage,

            true

        );

        document.querySelectorAll(
            "[data-feedback-category]"
        ).forEach(button => {

            const active =

                button.dataset.feedbackCategory ===
                selectedCategory;

            button.classList.toggle("active", active);

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

    }


    /* ======================================
       6. CHARACTER COUNTER
       ====================================== */

    function updateCharacterCount() {

        get("feedbackCharacterCount").textContent =

            message.value.length + " / 2000";

    }


    /* ======================================
       7. STAR RATING
       ====================================== */

    function getRating() {

        const selected = form.querySelector(

            'input[name="rating"]:checked'

        );

        return selected ? Number(selected.value) : 0;

    }


    function updateRating() {

        const rating = getRating();

        document.querySelectorAll(
            "[data-rating-label]"
        ).forEach(label => {

            label.classList.toggle(

                "selected",

                Number(label.dataset.ratingLabel)
                    <= rating

            );

        });

        const ratings = {

            0: [
                "No rating selected",
                "ಯಾವುದೇ ಮೌಲ್ಯಮಾಪನ ಆಯ್ಕೆ ಮಾಡಿಲ್ಲ"
            ],

            1: [
                "Very poor",
                "ತುಂಬಾ ಕಳಪೆ"
            ],

            2: [
                "Needs improvement",
                "ಸುಧಾರಣೆ ಅಗತ್ಯ"
            ],

            3: [
                "Average",
                "ಸರಾಸರಿ"
            ],

            4: [
                "Good",
                "ಉತ್ತಮ"
            ],

            5: [
                "Excellent",
                "ಅತ್ಯುತ್ತಮ"
            ]

        };

        get("feedbackRatingText").textContent =

            tr(...ratings[rating]);

    }


    function setRating(value) {

        form.querySelectorAll(
            'input[name="rating"]'
        ).forEach(input => {

            input.checked =

                Number(input.value) === Number(value);

        });

        updateRating();

    }


    /* ======================================
       8. STATUS MESSAGES
       ====================================== */

    function showStatus(en, kn, type = "info", focus = false) {

        lastStatus = { en, kn, type };

        const status = get("feedbackStatus");

        status.className =

            "feedback-status " + type;

        status.textContent = tr(en, kn);

        status.hidden = false;

        if (focus) {

            status.focus();

        }

    }


    function clearStatus() {

        lastStatus = null;

        get("feedbackStatus").hidden = true;

        get("feedbackStatus").textContent = "";

    }


    /* ======================================
       9. COLLECT FEEDBACK
       ====================================== */

    function collectFeedback() {

        const selectedRecord = database.find(

            item => item.id === scholarship.value

        );

        let selectedName = "";

        if (!scholarshipName.disabled) {

            selectedName = scholarshipName.value.trim();

        } else if (

            !scholarship.disabled &&
            selectedRecord

        ) {

            selectedName = selectedRecord.name;

        }

        return {

            category: category.value,

            scholarship_id: scholarship.disabled

                ? ""

                : scholarship.value,

            scholarship_name: selectedName,

            affected_page: affectedPage.disabled

                ? ""

                : affectedPage.value,

            subject: subject.value.trim(),

            message: message.value.trim(),

            reference_url: reference.value.trim(),

            email: email.value.trim(),

            rating: getRating() || "",

            language: getLanguage()

        };

    }


    /* ======================================
       10. VALIDATION
       ====================================== */

    function validateFeedback(requireConsent = true) {

        updateFields();

        subject.setCustomValidity("");
        message.setCustomValidity("");
        reference.setCustomValidity("");
        scholarshipName.setCustomValidity("");

        if (subject.value.trim().length < 5) {

            subject.setCustomValidity(

                tr(

                    "Enter at least 5 characters.",

                    "ಕನಿಷ್ಠ 5 ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ."

                )

            );

        }

        if (message.value.trim().length < 20) {

            message.setCustomValidity(

                tr(

                    "Enter at least 20 characters.",

                    "ಕನಿಷ್ಠ 20 ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ."

                )

            );

        }

        if (
            !scholarshipName.disabled &&
            !scholarshipName.value.trim()
        ) {

            scholarshipName.setCustomValidity(

                tr(

                    "Enter the scholarship name.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ."

                )

            );

        }

        if (reference.value.trim()) {

            try {

                const url = new URL(
                    reference.value.trim()
                );

                if (
                    !["https:", "http:"].includes(
                        url.protocol
                    ) ||
                    url.username ||
                    url.password
                ) {

                    throw new Error("Invalid URL");

                }

            } catch {

                reference.setCustomValidity(

                    tr(

                        "Enter a valid HTTP or HTTPS URL.",

                        "ಮಾನ್ಯ HTTP ಅಥವಾ HTTPS URL ನಮೂದಿಸಿ."

                    )

                );

            }

        }

        const originalRequired = consent.required;

        if (!requireConsent) {

            consent.required = false;

        }

        const valid = form.reportValidity();

        consent.required = originalRequired;

        if (!valid) {

            return false;

        }

        if (get("feedbackWebsite").value.trim()) {

            showStatus(

                "Unable to process this submission.",

                "ಈ ಸಲ್ಲಿಕೆಯನ್ನು ಸಂಸ್ಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

                "error",

                true

            );

            return false;

        }

        return true;

    }


    /* ======================================
       11. LOCAL DRAFT MANAGEMENT
       ====================================== */

    function readDraft() {

        try {

            const raw = localStorage.getItem(
                CONFIG.draftKey
            );

            if (!raw) {

                return null;

            }

            const draft = JSON.parse(raw);

            return draft &&
                   typeof draft === "object" &&
                   draft.data &&
                   typeof draft.data === "object"

                ? draft

                : null;

        } catch {

            return null;

        }

    }


    function updateDraftNotice() {

        get("feedbackDraftNotice").hidden =

            !readDraft();

    }


    function saveDraft() {

        const data = collectFeedback();

        // Email and consent are deliberately not saved.

        delete data.email;

        try {

            localStorage.setItem(

                CONFIG.draftKey,

                JSON.stringify({

                    savedAt: new Date().toISOString(),

                    data

                })

            );

            updateDraftNotice();

            showStatus(

                "Draft saved on this browser. Email and consent were not stored.",

                "ಕರಡನ್ನು ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಇಮೇಲ್ ಮತ್ತು ಒಪ್ಪಿಗೆಯನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ.",

                "success",

                true

            );

        } catch {

            showStatus(

                "Browser storage is unavailable. Download your feedback instead.",

                "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಲಭ್ಯವಿಲ್ಲ. ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.",

                "error",

                true

            );

        }

    }


    function restoreDraft() {

        const draft = readDraft();

        if (!draft) {

            return;

        }

        if (!window.confirm(

            tr(

                "Replace the current form with your saved draft?",

                "ಪ್ರಸ್ತುತ ಫಾರ್ಮ್ ಅನ್ನು ಉಳಿಸಿದ ಕರಡಿನಿಂದ ಬದಲಾಯಿಸಬೇಕೇ?"

            )

        )) {

            return;

        }

        const data = draft.data;

        category.value = data.category || "";

        scholarship.value = data.scholarship_id || "";

        if (

            data.scholarship_id &&
            !scholarship.value &&
            scholarshipCategories.has(category.value)

        ) {

            scholarship.value = "other";

        }

        scholarshipName.value =

            data.scholarship_name || "";

        affectedPage.value =

            data.affected_page || "";

        subject.value = data.subject || "";

        message.value = data.message || "";

        reference.value = data.reference_url || "";

        email.value = "";

        consent.checked = false;

        setRating(data.rating || 0);

        updateFields();

        updateCharacterCount();

        showStatus(

            "Saved draft restored. Please review it before submitting.",

            "ಉಳಿಸಿದ ಕರಡನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ. ಸಲ್ಲಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ.",

            "success",

            true

        );

    }


    function removeDraft() {

        try {

            localStorage.removeItem(
                CONFIG.draftKey
            );

            updateDraftNotice();

            return true;

        } catch {

            return false;

        }

    }


    function deleteDraft() {

        if (!window.confirm(

            tr(

                "Delete the saved feedback draft?",

                "ಉಳಿಸಿದ ಪ್ರತಿಕ್ರಿಯೆಯ ಕರಡನ್ನು ಅಳಿಸಬೇಕೇ?"

            )

        )) {

            return;

        }

        if (removeDraft()) {

            showStatus(

                "Saved draft deleted.",

                "ಉಳಿಸಿದ ಕರಡನ್ನು ಅಳಿಸಲಾಗಿದೆ.",

                "success",

                true

            );

        } else {

            showStatus(

                "Unable to delete the draft from browser storage.",

                "ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯಿಂದ ಕರಡನ್ನು ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

                "error",

                true

            );

        }

    }


    /* ======================================
       12. DOWNLOAD FEEDBACK
       ====================================== */

    function downloadFeedback() {

        if (!validateFeedback(false)) {

            return;

        }

        const data = collectFeedback();

        // Avoid including personal email in the download.

        delete data.email;

        const content = [

            "SCHOLARBRIDGE - FEEDBACK REPORT",

            "Status: Local copy - NOT SUBMITTED",

            "Created: " + new Date().toISOString(),

            "",

            "Category: " + data.category,

            "Scholarship ID: " + data.scholarship_id,

            "Scholarship: " + data.scholarship_name,

            "Affected page: " + data.affected_page,

            "Subject: " + data.subject,

            "",

            "Description:",

            data.message,

            "",

            "Official reference: " + data.reference_url,

            "Experience rating: " +
                (data.rating || "Not provided"),

            "",

            "This file has not been submitted to ScholarBridge."

        ].join("\n");

        const blob = new Blob(

            [content],

            { type: "text/plain;charset=utf-8" }

        );

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download =

            "ScholarBridge-Feedback-" +

            new Date().toISOString().slice(0, 10) +

            ".txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(() => {

            URL.revokeObjectURL(url);

        }, 1000);

        showStatus(

            "Feedback download requested. This is a local copy and has not been submitted.",

            "ಪ್ರತಿಕ್ರಿಯೆಯ ಡೌನ್‌ಲೋಡ್ ಪ್ರಾರಂಭಿಸಲಾಗಿದೆ. ಇದು ಸ್ಥಳೀಯ ಪ್ರತಿ ಮತ್ತು ಸಲ್ಲಿಸಲಾಗಿಲ್ಲ.",

            "success",

            true

        );

    }


    /* ======================================
       13. FORMSPREE CONFIGURATION
       ====================================== */

    function isConfigured() {

        return (

            /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/

                .test(CONFIG.endpoint)

        );

    }


    function updateSubmitButton() {

        submitButton.disabled =

            !ready ||
            !isConfigured() ||
            submitting;

        submitButton.textContent = submitting

            ? tr(
                "Submitting...",
                "ಸಲ್ಲಿಸಲಾಗುತ್ತಿದೆ..."
            )

            : tr(
                "Submit Feedback",
                "ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ"
            );

        get("feedbackConfigNotice").hidden =

            isConfigured();

    }


    /* ======================================
       14. GENERATE REFERENCE ID
       ====================================== */

    function createReferenceId() {

        const date = new Date()

            .toISOString()

            .slice(0, 10)

            .replace(/-/g, "");

        const bytes = new Uint8Array(6);

        crypto.getRandomValues(bytes);

        const random = Array.from(bytes)

            .map(value =>

                value.toString(16).padStart(2, "0")

            )

            .join("")

            .toUpperCase();

        return "SB-FB-" + date + "-" + random;

    }


    /* ======================================
       15. SUBMIT FEEDBACK
       ====================================== */

    async function submitFeedback(event) {

        event.preventDefault();

        if (submitting) {

            return;

        }

        if (!isConfigured()) {

            showStatus(

                "Online submission is not configured.",

                "ಆನ್‌ಲೈನ್ ಸಲ್ಲಿಕೆಯನ್ನು ಸಂರಚಿಸಲಾಗಿಲ್ಲ.",

                "error",

                true

            );

            return;

        }

        if (!validateFeedback(true)) {

            return;

        }

        const data = collectFeedback();

        const referenceId = createReferenceId();

        const payload = {

            ...data,

            reference_id: referenceId,

            submitted_at: new Date().toISOString(),

            consent: "Accepted",

            _gotcha: get("feedbackWebsite").value

        };

        submitting = true;

        clearStatus();

        form.setAttribute("aria-busy", "true");

        const controls = Array.from(form.elements);

        const previousStates = controls.map(

            control => control.disabled

        );

        controls.forEach(control => {

            control.disabled = true;

        });

        updateSubmitButton();

        const controller = new AbortController();

        const timeoutId = setTimeout(

            () => controller.abort(),

            CONFIG.timeout

        );

        try {

            const response = await fetch(

                CONFIG.endpoint,

                {

                    method: "POST",

                    headers: {

                        "Content-Type": "application/json",

                        "Accept": "application/json"

                    },

                    body: JSON.stringify(payload),

                    signal: controller.signal

                }

            );

            const result = await response.json();

            if (

                !response.ok ||

                result.ok !== true ||

                (
                    Array.isArray(result.errors) &&
                    result.errors.length > 0
                )

            ) {

                throw new Error(
                    "Submission service did not confirm success."
                );

            }

            // Show success only after server confirmation.

            get("feedbackReferenceId").textContent =

                referenceId;

            removeDraft();

            form.hidden = true;

            get("feedbackSuccess").hidden = false;

            get("feedbackSuccess").focus();

            console.log(

                "Feedback accepted:",

                referenceId

            );

        } catch (error) {

            console.warn(

                "Feedback submission not confirmed:",

                error.name

            );

            showStatus(

                "Submission could not be confirmed. Check your connection and try again. If the request timed out, it may already have reached the service.",

                "ಸಲ್ಲಿಕೆಯನ್ನು ದೃಢೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ. ಸಮಯ ಮೀರಿದ್ದರೆ ವಿನಂತಿ ಸೇವೆಯನ್ನು ತಲುಪಿರಬಹುದು.",

                "error",

                true

            );

        } finally {

            clearTimeout(timeoutId);

            submitting = false;

            form.removeAttribute("aria-busy");

            controls.forEach((control, index) => {

                control.disabled = previousStates[index];

            });

            updateFields();

            updateSubmitButton();

        }

    }


    /* ======================================
       16. RESET FORM
       ====================================== */

    function resetFormState() {

        [

            subject,
            message,
            reference,
            scholarshipName

        ].forEach(field => {

            field.setCustomValidity("");

        });

        updateFields();

        updateCharacterCount();

        updateRating();

        clearStatus();

        updateSubmitButton();

    }


    /* ======================================
       17. URL PARAMETER INTEGRATION
       ====================================== */

    function applyURLParameters() {

        const params = new URLSearchParams(

            window.location.search

        );

        const requestedCategory =

            params.get("category");

        const scholarshipId =

            params.get("scholarship");

        const validCategory = Array.from(

            category.options

        ).some(option =>

            option.value === requestedCategory

        );

        if (requestedCategory && validCategory) {

            category.value = requestedCategory;

        }

        if (scholarshipId) {

            if (!scholarshipCategories.has(category.value)) {

                category.value = "scholarship_error";

            }

            const record = database.find(

                item => item.id === scholarshipId

            );

            if (record) {

                scholarship.value = record.id;

                subject.value =

                    (
                        "Correction: " + record.name
                    ).slice(0, 120);

            } else {

                scholarship.value = "other";

            }

        }

        updateFields();

    }


    /* ======================================
       18. EVENT LISTENERS
       ====================================== */

    function bindEvents() {

        category.addEventListener(

            "change",

            updateFields

        );

        scholarship.addEventListener(

            "change",

            updateFields

        );

        message.addEventListener(

            "input",

            updateCharacterCount

        );

        [

            subject,
            message,
            reference,
            scholarshipName

        ].forEach(field => {

            field.addEventListener("input", () => {

                field.setCustomValidity("");

            });

        });

        form.querySelectorAll(
            'input[name="rating"]'
        ).forEach(input => {

            input.addEventListener(

                "change",

                updateRating

            );

        });

        document.querySelectorAll(
            "[data-feedback-category]"
        ).forEach(button => {

            button.addEventListener("click", () => {

                if (submitting) {

                    return;

                }

                if (form.hidden) {

                    form.reset();

                    form.hidden = false;

                    get("feedbackSuccess").hidden = true;

                }

                category.value =

                    button.dataset.feedbackCategory;

                updateFields();

                category.focus();

                get("feedbackFormSection")

                    .scrollIntoView({

                        behavior: "auto",

                        block: "start"

                    });

            });

        });

        get("clearFeedbackRating")

            .addEventListener("click", () => {

                setRating(0);

            });

        get("saveFeedbackDraft")

            .addEventListener("click", saveDraft);

        get("restoreFeedbackDraft")

            .addEventListener("click", restoreDraft);

        get("deleteFeedbackDraft")

            .addEventListener("click", deleteDraft);

        get("downloadFeedback")

            .addEventListener("click", downloadFeedback);

        form.addEventListener(

            "submit",

            submitFeedback

        );

        form.addEventListener("reset", () => {

            setTimeout(resetFormState, 0);

        });

        get("newFeedback")

            .addEventListener("click", () => {

                form.reset();

                get("feedbackSuccess").hidden = true;

                form.hidden = false;

                category.focus();

            });

        document.addEventListener(

            "scholarbridge:language-changed",

            applyTranslations

        );

        const observer = new MutationObserver(

            applyTranslations

        );

        observer.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );

    }


    /* ======================================
       19. INITIALIZATION
       ====================================== */

    async function initialize() {

        get("year").textContent =

            new Date().getFullYear();

        bindEvents();

        updateFields();

        updateCharacterCount();

        updateRating();

        updateDraftNotice();

        applyTranslations();

        await loadScholarships();

        applyURLParameters();

        ready = true;

        updateSubmitButton();

        console.log(

            "ScholarBridge Feedback engine loaded!"

        );

        console.log(

            "Scholarship records:",

            database.length

        );

        console.log(

            "Online submission configured:",

            isConfigured()

        );

        console.log(

            "Supported languages: English and Kannada"

        );

    }


    /* ======================================
       20. PUBLIC API
       ====================================== */

    window.ScholarFeedback = {

        isReady: () => ready,

        getScholarshipCount: () => database.length,

        isConfigured: isConfigured,

        getLanguage: getLanguage,

        getRating: getRating,

        hasDraft: () => Boolean(readDraft())

    };


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initialize

        );

    } else {

        initialize();

    }

})();
