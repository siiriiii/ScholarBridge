
/* ==========================================
   SCHOLARBRIDGE - FAQ ENGINE
   ========================================== */

(function () {

    "use strict";


    /* ======================================
       1. CONFIGURATION
       ====================================== */

    const FAQ_DATABASE_URL = "data/faq.json";

    let faqDatabase = [];

    let selectedCategory = "all";

    let isLoading = false;

    let hasError = false;

    let databaseReady = false;

    const expandedQuestions = new Set();


    /* ======================================
       2. CATEGORY CONFIGURATION
       ====================================== */

    const categories = [

        {
            id: "all",
            icon: "ALL",
            en: "All Questions",
            kn: "ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳು"
        },

        {
            id: "general",
            icon: "01",
            en: "General Questions",
            kn: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು"
        },

        {
            id: "eligibility",
            icon: "02",
            en: "Scholarship Eligibility",
            kn: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತೆ"
        },

        {
            id: "documents",
            icon: "03",
            en: "Required Documents",
            kn: "ಅಗತ್ಯ ದಾಖಲೆಗಳು"
        },

        {
            id: "portals",
            icon: "04",
            en: "Karnataka SSP and NSP",
            kn: "ಕರ್ನಾಟಕ SSP ಮತ್ತು NSP"
        },

        {
            id: "application",
            icon: "05",
            en: "Application Process",
            kn: "ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಪ್ರಕ್ರಿಯೆ"
        },

        {
            id: "website",
            icon: "06",
            en: "Website Features and Privacy",
            kn: "ವೆಬ್‌ಸೈಟ್ ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ಗೌಪ್ಯತೆ"
        }

    ];


    /* ======================================
       3. HTML ELEMENTS
       ====================================== */

    const get = id => document.getElementById(id);

    const searchInput = get("faqSearch");

    const clearSearchButton = get("clearFaqSearch");

    const categoryContainer = get("faqCategories");

    const faqList = get("faqList");

    const resultCount = get("faqResultCount");

    const resultsTitle = get("faqResultsTitle");

    const loadingBox = get("faqLoading");

    const emptyBox = get("faqEmpty");

    const errorBox = get("faqError");

    const expandButton = get("expandAllFaq");

    const collapseButton = get("collapseAllFaq");

    const resetButton = get("resetFaqFilters");

    const retryButton = get("retryFaq");

    if (!faqList || !searchInput) {
        return;
    }


    /* ======================================
       4. KANNADA INTERFACE TRANSLATIONS
       ====================================== */

    const kannada = {

        heroTag:
            "SCHOLARBRIDGE ಸಹಾಯ ಕೇಂದ್ರ",

        heroTitle:
            "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",

        heroDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ, ಅರ್ಹತೆ, ದಾಖಲೆಗಳು ಮತ್ತು ಅರ್ಜಿ ವಿಧಾನಗಳ ಕುರಿತು ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಹುಡುಕಿ.",

        searchLabel:
            "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳನ್ನು ಹುಡುಕಿ",

        searchHint:
            "ಆದಾಯ, ದಾಖಲೆಗಳು, SSP, NSP ಅಥವಾ ಅರ್ಹತೆಯನ್ನು ಹುಡುಕಿ.",

        browseTitle:
            "ವರ್ಗದ ಮೂಲಕ ಹುಡುಕಿ",

        browseDescription:
            "ನಿಮಗೆ ಅಗತ್ಯವಿರುವ ಮಾಹಿತಿಯನ್ನು ತ್ವರಿತವಾಗಿ ಹುಡುಕಲು ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

        noticeTitle:
            "ಪ್ರಮುಖ ಮಾಹಿತಿ",

        noticeDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳು, ಗಡುವುಗಳು ಮತ್ತು ಅರ್ಹತಾ ಅವಶ್ಯಕತೆಗಳು ಬದಲಾಗಬಹುದು. ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕ ಪ್ರಸ್ತುತ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

        allQuestions:
            "ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳು",

        expandAll:
            "ಎಲ್ಲವನ್ನೂ ವಿಸ್ತರಿಸಿ",

        collapseAll:
            "ಎಲ್ಲವನ್ನೂ ಮುಚ್ಚಿ",

        loading:
            "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",

        emptyTitle:
            "ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",

        emptyDescription:
            "ಬೇರೆ ಪದವನ್ನು ಹುಡುಕಿ ಅಥವಾ ಮತ್ತೊಂದು ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

        resetFilters:
            "ಫಿಲ್ಟರ್‌ಗಳನ್ನು ಮರುಹೊಂದಿಸಿ",

        errorTitle:
            "ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ",

        errorDescription:
            "ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಪುಟವನ್ನು ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ.",

        retry:
            "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",

        resourcesTitle:
            "ಉಪಯುಕ್ತ ಸಂಪನ್ಮೂಲಗಳು",

        resourcesDescription:
            "ಹೆಚ್ಚಿನ ಪರಿಕರಗಳು ಮತ್ತು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",

        checkerTitle:
            "ಅರ್ಹತಾ ಪರಿಶೀಲಕ",

        checkerDescription:
            "ನಿಮ್ಮ ವಿದ್ಯಾರ್ಥಿ ವಿವರಗಳ ಆಧಾರದ ಮೇಲೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ.",

        checkEligibility:
            "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",

        documentsTitle:
            "ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",

        documentsDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗೆ ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ.",

        viewDocuments:
            "ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯನ್ನು ವೀಕ್ಷಿಸಿ",

        guideTitle:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ",

        guideDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯ ಸಾಮಾನ್ಯ ಹಂತಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",

        readGuide:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಓದಿ",

        officialTitle:
            "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್‌ಗಳು",

        officialDescription:
            "ಪ್ರಸ್ತುತ ಅರ್ಹತಾ ನಿಯಮಗಳು, ಅರ್ಜಿ ಗಡುವುಗಳು ಮತ್ತು ಅರ್ಜಿಯ ಸ್ಥಿತಿಗಾಗಿ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಭೇಟಿ ನೀಡಿ.",

        visitSSP:
            "ಕರ್ನಾಟಕ SSP",

        visitNSP:
            "ರಾಷ್ಟ್ರೀಯ NSP",

        ctaTitle:
            "ಇನ್ನೂ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",

        ctaDescription:
            "ನೀವು ಹುಡುಕುತ್ತಿರುವ ಉತ್ತರ ಸಿಗಲಿಲ್ಲವೇ? ಹೆಚ್ಚಿನ ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ScholarBridge ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಅಥವಾ ಹೊಸ ಪ್ರಶ್ನೆಯನ್ನು ಸೂಚಿಸಿ.",

        contactUs:
            "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",

        exploreScholarships:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",

        footerText:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    /* ======================================
       5. DYNAMIC TRANSLATIONS
       ====================================== */

    const messages = {

        en: {

            searchPlaceholder:
                "Search for a question...",

            clearSearch:
                "Clear search",

            categoriesLabel:
                "FAQ categories",

            loading:
                "Loading questions...",

            error:
                "Unable to load questions.",

            question:
                "question",

            questions:
                "questions",

            resultCount: function (shown, total) {

                return "Showing " +
                    shown +
                    " of " +
                    total +
                    " questions";

            }

        },

        kn: {

            searchPlaceholder:
                "ಪ್ರಶ್ನೆಯನ್ನು ಹುಡುಕಿ...",

            clearSearch:
                "ಹುಡುಕಾಟವನ್ನು ತೆರವುಗೊಳಿಸಿ",

            categoriesLabel:
                "ಪ್ರಶ್ನೆಗಳ ವರ್ಗಗಳು",

            loading:
                "ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",

            error:
                "ಪ್ರಶ್ನೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",

            question:
                "ಪ್ರಶ್ನೆ",

            questions:
                "ಪ್ರಶ್ನೆಗಳು",

            resultCount: function (shown, total) {

                return total +
                    " ಪ್ರಶ್ನೆಗಳಲ್ಲಿ " +
                    shown +
                    " ತೋರಿಸಲಾಗುತ್ತಿದೆ";

            }

        }

    };


    /* ======================================
       6. PRESERVE ENGLISH CONTENT
       ====================================== */

    const translationElements = Array.from(
        document.querySelectorAll("[data-faq-key]")
    );

    const originalEnglish = new WeakMap();

    translationElements.forEach(element => {

        originalEnglish.set(
            element,
            element.textContent.trim().replace(/\s+/g, " ")
        );

        element.setAttribute("data-no-translate", "");

    });


    /* ======================================
       7. LANGUAGE HELPERS
       ====================================== */

    function getLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage
                === "function"
        ) {

            return window.ScholarLanguage.getLanguage()
                === "kn"
                ? "kn"
                : "en";

        }

        return document.documentElement.lang === "kn"
            ? "kn"
            : "en";

    }


    function getMessages() {

        return messages[getLanguage()];

    }


    function getLocalizedText(value) {

        if (!value) {
            return "";
        }

        return value[getLanguage()] || value.en || "";

    }


    function getCategory(categoryId) {

        return categories.find(
            category => category.id === categoryId
        );

    }


    function getCategoryName(categoryId) {

        const category = getCategory(categoryId);

        return category
            ? category[getLanguage()]
            : categoryId;

    }


    /* ======================================
       8. SEARCH NORMALIZATION
       ====================================== */

    function normalize(value) {

        return String(value || "")
            .normalize("NFC")
            .toLocaleLowerCase()
            .trim()
            .replace(/\s+/g, " ");

    }


    /* ======================================
       9. VALIDATE FAQ DATABASE
       ====================================== */

    function validateDatabase(data) {

        if (!Array.isArray(data) || data.length === 0) {

            throw new Error(
                "FAQ database must contain questions."
            );

        }

        const ids = new Set();

        const validCategories = categories
            .filter(category => category.id !== "all")
            .map(category => category.id);

        data.forEach(item => {

            if (
                !item ||
                typeof item.id !== "string" ||
                !item.id.trim() ||
                !validCategories.includes(item.category)
            ) {

                throw new Error(
                    "Invalid FAQ record."
                );

            }

            if (ids.has(item.id)) {

                throw new Error(
                    "Duplicate FAQ ID: " + item.id
                );

            }

            ids.add(item.id);

            ["question", "answer"].forEach(field => {

                if (
                    !item[field] ||
                    typeof item[field].en !== "string" ||
                    typeof item[field].kn !== "string" ||
                    !item[field].en.trim() ||
                    !item[field].kn.trim()
                ) {

                    throw new Error(
                        "Missing translation: " + item.id
                    );

                }

            });

            if (
                !Array.isArray(item.keywords) ||
                !item.keywords.every(
                    keyword => typeof keyword === "string"
                )
            ) {

                throw new Error(
                    "Invalid FAQ keywords: " + item.id
                );

            }

        });

        return data;

    }


    /* ======================================
       10. LOAD FAQ DATABASE
       ====================================== */

    async function loadFaqDatabase() {

        if (isLoading) {
            return;
        }

        isLoading = true;

        hasError = false;

        databaseReady = false;

        loadingBox.hidden = false;

        errorBox.hidden = true;

        emptyBox.hidden = true;

        faqList.replaceChildren();

        categoryContainer.replaceChildren();

        expandButton.disabled = true;

        collapseButton.disabled = true;

        resultCount.textContent =
            getMessages().loading;


        try {

            const response = await fetch(

                FAQ_DATABASE_URL,

                {
                    cache: "no-store"
                }

            );

            if (!response.ok) {

                throw new Error(
                    "FAQ HTTP error: " + response.status
                );

            }

            const data = await response.json();

            faqDatabase = validateDatabase(data);

            databaseReady = true;

            isLoading = false;

            loadingBox.hidden = true;

            renderCategories();

            renderFaqs();

            console.log(
                "ScholarBridge FAQ database loaded successfully!"
            );

            console.log(
                "Total FAQ questions:",
                faqDatabase.length
            );

            console.log(
                "FAQ categories:",
                categories.length - 1
            );

            console.table(

                categories
                    .filter(category => category.id !== "all")
                    .map(category => ({

                        Category: category.en,

                        Questions: faqDatabase.filter(
                            item => item.category === category.id
                        ).length

                    }))

            );

        } catch (error) {

            hasError = true;

            databaseReady = false;

            isLoading = false;

            loadingBox.hidden = true;

            errorBox.hidden = false;

            resultCount.textContent =
                getMessages().error;

            console.error(
                "FAQ database error:",
                error
            );

        }

    }


    /* ======================================
       11. CREATE CATEGORY BUTTONS
       ====================================== */

    function renderCategories() {

        if (!databaseReady) {
            return;
        }

        const fragment =
            document.createDocumentFragment();

        const language = getLanguage();

        const labels = getMessages();

        categories.forEach(category => {

            const count = category.id === "all"

                ? faqDatabase.length

                : faqDatabase.filter(
                    item => item.category === category.id
                ).length;


            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "faq-category-btn";

            button.dataset.category = category.id;

            const active =
                selectedCategory === category.id;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );


            const icon =
                document.createElement("span");

            icon.className = "faq-category-icon";

            icon.textContent = category.icon;

            icon.setAttribute("aria-hidden", "true");


            const name =
                document.createElement("span");

            name.className = "faq-category-name";

            name.textContent = category[language];


            const countLabel =
                document.createElement("span");

            countLabel.className = "faq-category-count";

            countLabel.textContent =

                count + " " +

                (count === 1
                    ? labels.question
                    : labels.questions);


            button.append(
                icon,
                name,
                countLabel
            );

            fragment.appendChild(button);

        });

        categoryContainer.replaceChildren(fragment);

    }


    /* ======================================
       12. FILTER QUESTIONS
       ====================================== */

    function getFilteredFaqs() {

        const query = normalize(searchInput.value);

        const searchWords = query
            ? query.split(/\s+/)
            : [];


        return faqDatabase.filter(item => {

            const matchesCategory =

                selectedCategory === "all" ||

                item.category === selectedCategory;


            if (!matchesCategory) {
                return false;
            }


            const category = getCategory(item.category);

            const searchableText = normalize([

                item.question.en,

                item.question.kn,

                item.answer.en,

                item.answer.kn,

                category.en,

                category.kn,

                ...item.keywords

            ].join(" "));


            const matchesSearch = searchWords.every(

                word => searchableText.includes(word)

            );

            return matchesSearch;

        });

    }


    /* ======================================
       13. CREATE A FAQ ITEM
       ====================================== */

    function createFaqItem(item) {

        const details =
            document.createElement("details");

        details.className = "faq-item";

        details.id = item.id.toLowerCase();

        details.dataset.faqId = item.id;

        details.open =
            expandedQuestions.has(item.id);


        const summary =
            document.createElement("summary");


        const question =
            document.createElement("span");

        question.className = "faq-question-text";

        question.textContent =
            getLocalizedText(item.question);


        const icon =
            document.createElement("span");

        icon.className = "faq-toggle-icon";

        icon.setAttribute("aria-hidden", "true");


        summary.append(
            question,
            icon
        );


        const answerContainer =
            document.createElement("div");

        answerContainer.className = "faq-answer";


        const answer =
            document.createElement("p");

        answer.textContent =
            getLocalizedText(item.answer);


        answerContainer.appendChild(answer);

        details.append(
            summary,
            answerContainer
        );


        details.addEventListener("toggle", function () {

            if (!details.isConnected) {
                return;
            }

            if (details.open) {

                expandedQuestions.add(item.id);

            } else {

                expandedQuestions.delete(item.id);

            }

            updateAccordionButtons();

        });

        return details;

    }


    /* ======================================
       14. RENDER FAQ GROUPS
       ====================================== */

    function renderFaqs() {

        if (!databaseReady) {
            return;
        }

        const filteredFaqs = getFilteredFaqs();

        const fragment =
            document.createDocumentFragment();

        const labels = getMessages();

        resultsTitle.textContent =
            getCategoryName(selectedCategory);

        resultCount.textContent = labels.resultCount(

            filteredFaqs.length,

            faqDatabase.length

        );

        emptyBox.hidden =
            filteredFaqs.length !== 0;

        errorBox.hidden = true;

        loadingBox.hidden = true;


        categories

            .filter(category => category.id !== "all")

            .forEach(category => {

                const groupQuestions =
                    filteredFaqs.filter(

                        item => item.category === category.id

                    );


                if (groupQuestions.length === 0) {
                    return;
                }


                const section =
                    document.createElement("section");

                section.className = "faq-group";


                const heading =
                    document.createElement("h3");

                heading.className = "faq-group-title";

                heading.id =
                    "faq-group-" + category.id;

                section.setAttribute(
                    "aria-labelledby",
                    heading.id
                );


                const headingText =
                    document.createElement("span");

                headingText.textContent =
                    getCategoryName(category.id);


                const badge =
                    document.createElement("span");

                badge.className = "faq-group-count";

                badge.textContent =
                    groupQuestions.length;


                heading.append(
                    headingText,
                    badge
                );

                section.appendChild(heading);


                groupQuestions.forEach(item => {

                    section.appendChild(
                        createFaqItem(item)
                    );

                });

                fragment.appendChild(section);

            });


        faqList.replaceChildren(fragment);

        updateAccordionButtons();

    }


    /* ======================================
       15. CATEGORY SELECTION
       ====================================== */

    function selectCategory(categoryId) {

        if (!getCategory(categoryId)) {
            return;
        }

        selectedCategory = categoryId;

        categoryContainer.querySelectorAll(
            "[data-category]"
        ).forEach(button => {

            const active =

                button.dataset.category ===
                selectedCategory;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        renderFaqs();

    }


    /* ======================================
       16. ACCORDION BUTTON STATES
       ====================================== */

    function updateAccordionButtons() {

        const items = Array.from(

            faqList.querySelectorAll(".faq-item")

        );

        expandButton.disabled =

            items.length === 0 ||

            items.every(item => item.open);


        collapseButton.disabled =

            items.length === 0 ||

            items.every(item => !item.open);

    }


    /* ======================================
       17. EXPAND AND COLLAPSE ALL
       ====================================== */

    function setAllQuestions(open) {

        faqList.querySelectorAll(
            ".faq-item"
        ).forEach(item => {

            item.open = open;

            const id = item.dataset.faqId;

            if (open) {

                expandedQuestions.add(id);

            } else {

                expandedQuestions.delete(id);

            }

        });

        updateAccordionButtons();

    }


    /* ======================================
       18. RESET FILTERS
       ====================================== */

    function resetFilters() {

        searchInput.value = "";

        clearSearchButton.hidden = true;

        expandedQuestions.clear();

        selectCategory("all");

    }


    /* ======================================
       19. APPLY LANGUAGE
       ====================================== */

    function applyTranslations() {

        const language = getLanguage();

        const labels = getMessages();


        translationElements.forEach(element => {

            // The results heading is controlled by
            // the currently selected category.

            if (element === resultsTitle) {
                return;
            }

            const key = element.dataset.faqKey;

            const text = language === "kn"

                ? kannada[key] || originalEnglish.get(element)

                : originalEnglish.get(element);


            if (element.textContent !== text) {

                element.textContent = text;

            }

        });


        searchInput.placeholder =
            labels.searchPlaceholder;

        clearSearchButton.setAttribute(
            "aria-label",
            labels.clearSearch
        );

        categoryContainer.setAttribute(
            "aria-label",
            labels.categoriesLabel
        );


        document.title = language === "kn"

            ? "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು | ScholarBridge"

            : "Frequently Asked Questions | ScholarBridge";


        resultsTitle.textContent =
            getCategoryName(selectedCategory);


        if (databaseReady) {

            // Preserve keyboard focus when translating.

            const activeElement =
                document.activeElement;

            const activeCategory =
                activeElement?.dataset?.category;

            const activeFaq =
                activeElement?.closest(".faq-item")
                    ?.dataset.faqId;


            renderCategories();

            renderFaqs();


            if (activeCategory) {

                const button = Array.from(

                    categoryContainer.querySelectorAll(
                        "[data-category]"
                    )

                ).find(

                    item => item.dataset.category === activeCategory

                );

                button?.focus({
                    preventScroll: true
                });

            } else if (activeFaq) {

                const item = Array.from(

                    faqList.querySelectorAll(".faq-item")

                ).find(

                    question =>
                        question.dataset.faqId === activeFaq

                );

                item?.querySelector("summary")?.focus({

                    preventScroll: true

                });

            }

        } else if (hasError) {

            resultCount.textContent = labels.error;

        } else {

            resultCount.textContent = labels.loading;

        }

    }


    /* ======================================
       20. EVENT LISTENERS
       ====================================== */

    function initializeEvents() {

        searchInput.addEventListener(
            "input",
            function () {

                clearSearchButton.hidden =
                    searchInput.value.length === 0;

                renderFaqs();

            }
        );


        clearSearchButton.addEventListener(
            "click",
            function () {

                searchInput.value = "";

                clearSearchButton.hidden = true;

                renderFaqs();

                searchInput.focus();

            }
        );


        categoryContainer.addEventListener(
            "click",
            function (event) {

                const button = event.target.closest(
                    "[data-category]"
                );

                if (!button) {
                    return;
                }

                selectCategory(
                    button.dataset.category
                );

            }
        );


        expandButton.addEventListener(
            "click",
            function () {

                setAllQuestions(true);

            }
        );


        collapseButton.addEventListener(
            "click",
            function () {

                setAllQuestions(false);

            }
        );


        resetButton.addEventListener(
            "click",
            function () {

                resetFilters();

                searchInput.focus();

            }
        );


        retryButton.addEventListener(
            "click",
            loadFaqDatabase
        );


        document.addEventListener(
            "scholarbridge:language-changed",
            applyTranslations
        );


        let previousLanguage = getLanguage();

        const languageObserver =
            new MutationObserver(function () {

                const currentLanguage = getLanguage();

                if (currentLanguage !== previousLanguage) {

                    previousLanguage = currentLanguage;

                    applyTranslations();

                }

            });


        languageObserver.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );

    }


    /* ======================================
       21. FOOTER YEAR
       ====================================== */

    function updateYear() {

        const year = get("year");

        if (year) {

            year.textContent =
                new Date().getFullYear();

        }

    }


    /* ======================================
       22. PRINT FAQ ANSWERS
       ====================================== */

    let printStates = null;

    window.addEventListener(
        "beforeprint",
        function () {

            if (printStates !== null) {
                return;
            }

            printStates = Array.from(

                faqList.querySelectorAll(".faq-item")

            ).map(item => ({

                item: item,

                open: item.open

            }));


            printStates.forEach(record => {

                record.item.open = true;

            });

        }
    );


    window.addEventListener(
        "afterprint",
        function () {

            if (!printStates) {
                return;
            }

            printStates.forEach(record => {

                record.item.open = record.open;

            });

            printStates = null;

            updateAccordionButtons();

        }
    );


    /* ======================================
       23. PUBLIC FAQ FUNCTIONS
       ====================================== */

    window.ScholarFAQ = {

        getTotalQuestions: function () {

            return faqDatabase.length;

        },

        getVisibleQuestions: function () {

            return getFilteredFaqs().length;

        },

        getSelectedCategory: function () {

            return selectedCategory;

        },

        setCategory: selectCategory,

        resetFilters: resetFilters,

        expandAll: function () {

            setAllQuestions(true);

        },

        collapseAll: function () {

            setAllQuestions(false);

        },

        refreshLanguage: applyTranslations,

        reloadDatabase: loadFaqDatabase

    };


    /* ======================================
       24. INITIALIZATION
       ====================================== */

    function initialize() {

        updateYear();

        initializeEvents();

        applyTranslations();

        loadFaqDatabase();

        console.log(
            "ScholarBridge FAQ engine initialized!"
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
