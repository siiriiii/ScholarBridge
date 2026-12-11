
// ==========================================
// SCHOLARBRIDGE - APPLICATION GUIDE ENGINE
// ==========================================

(function () {
    "use strict";

    const STORAGE_KEY = "scholarbridge_application_progress";

    let completedTasks = new Set();

    const get = id => document.getElementById(id);

    const checkboxes = Array.from(
        document.querySelectorAll("[data-guide-task]")
    );

    const validTasks = new Set(
        checkboxes.map(input => input.dataset.guideTask)
    );

    // ======================================
    // 1. LOAD CHECKLIST PROGRESS
    // ======================================

    function loadProgress() {
        try {
            const stored = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            completedTasks = new Set(
                Array.isArray(stored)
                    ? stored.filter(task => validTasks.has(task))
                    : []
            );

            get("guideStorageWarning").hidden = true;

        } catch (error) {
            completedTasks = new Set();

            get("guideStorageWarning").hidden = false;

            console.warn(
                "Application checklist storage unavailable.",
                error
            );
        }
    }

    // ======================================
    // 2. SAVE CHECKLIST PROGRESS
    // ======================================

    function saveProgress() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify([...completedTasks])
            );

            get("guideStorageWarning").hidden = true;

        } catch (error) {
            get("guideStorageWarning").hidden = false;

            console.warn(
                "Unable to save application progress.",
                error
            );
        }
    }

    // ======================================
    // 3. DETECT CURRENT LANGUAGE
    // ======================================

    function isKannada() {
        return window.ScholarLanguage
            ? window.ScholarLanguage.getLanguage() === "kn"
            : document.documentElement.lang === "kn";
    }

    // ======================================
    // 4. UPDATE PROGRESS DISPLAY
    // ======================================

    function updateProgress() {
        const total = validTasks.size;

        const completed = completedTasks.size;

        const percentage = total > 0
            ? Math.round((completed / total) * 100)
            : 0;

        const kannada = isKannada();

        const progressText = get("guideProgressText");
        const progressMessage = get("guideProgressMessage");

        // These dynamic messages are translated
        // directly by this script.

        progressText.setAttribute("data-no-translate", "");
        progressMessage.setAttribute("data-no-translate", "");

        progressText.textContent = kannada

            ? `${total} ರಲ್ಲಿ ${completed} ಕಾರ್ಯಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ`

            : `${completed} of ${total} tasks completed`;

        get("guideProgressPercentage").textContent =
            `${percentage}%`;

        get("guideProgressFill").style.width =
            `${percentage}%`;

        get("guideProgress").setAttribute(
            "aria-valuenow",
            String(percentage)
        );

        if (completed === 0) {
            progressMessage.textContent = kannada

                ? "ನಿಮ್ಮ ಅರ್ಜಿಯ ಸಿದ್ಧತೆಯನ್ನು ಪ್ರಾರಂಭಿಸಿ."

                : "Start preparing your application.";

        } else if (completed === total) {
            progressMessage.textContent = kannada

                ? "ಎಲ್ಲಾ ಪಟ್ಟಿಯ ಕಾರ್ಯಗಳು ಪೂರ್ಣಗೊಂಡಿವೆ. ಅಧಿಕೃತ ಅರ್ಜಿಯ ಸ್ಥಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ."

                : "All checklist tasks completed. Continue checking your official application status.";

        } else {
            progressMessage.textContent = kannada

                ? `${total - completed} ಕಾರ್ಯಗಳು ಬಾಕಿ ಇವೆ.`

                : `${total - completed} preparation tasks remaining.`;
        }

        get("resetGuideChecklist").disabled =
            completed === 0;
    }

    // ======================================
    // 5. RENDER CHECKLIST
    // ======================================

    function renderChecklist() {
        checkboxes.forEach(input => {
            const task = input.dataset.guideTask;

            input.checked = completedTasks.has(task);

            const card = input.closest(".guide-check-item");

            if (card) {
                card.classList.toggle(
                    "is-complete",
                    input.checked
                );
            }
        });

        updateProgress();
    }

    // ======================================
    // 6. HANDLE CHECKBOX CHANGES
    // ======================================

    function handleTaskChange(event) {
        const input = event.target.closest(
            "[data-guide-task]"
        );

        if (!input) {
            return;
        }

        const task = input.dataset.guideTask;

        if (!validTasks.has(task)) {
            return;
        }

        if (input.checked) {
            completedTasks.add(task);
        } else {
            completedTasks.delete(task);
        }

        saveProgress();

        renderChecklist();
    }

    // ======================================
    // 7. RESET CHECKLIST
    // ======================================

    function resetChecklist() {
        if (completedTasks.size === 0) {
            return;
        }

        const message = isKannada()

            ? "ಅರ್ಜಿಯ ಪರಿಶೀಲನಾ ಪಟ್ಟಿಯ ಪ್ರಗತಿಯನ್ನು ಮರುಹೊಂದಿಸಬೇಕೇ?"

            : "Reset your application preparation checklist?";

        if (!window.confirm(message)) {
            return;
        }

        completedTasks.clear();

        saveProgress();

        renderChecklist();

        if (checkboxes.length > 0) {
            checkboxes[0].focus();
        }

        console.log("Application checklist reset.");
    }

    // ======================================
    // 8. PRINT APPLICATION GUIDE
    // ======================================

    function printGuide() {
        const faqItems = Array.from(
            document.querySelectorAll(".guide-faq details")
        );

        const previousStates = faqItems.map(
            item => item.open
        );

        try {
            // Expand FAQs for the printed guide.

            faqItems.forEach(item => {
                item.open = true;
            });

            window.print();

        } finally {
            // Restore previous FAQ states.

            faqItems.forEach((item, index) => {
                item.open = previousStates[index];
            });
        }
    }

    // ======================================
    // 9. SYNCHRONIZE BROWSER TABS
    // ======================================

    window.addEventListener("storage", function (event) {
        if (
            event.key === STORAGE_KEY ||
            event.key === null
        ) {
            loadProgress();

            renderChecklist();
        }
    });

    // ======================================
    // 10. LANGUAGE COMPATIBILITY
    // ======================================

    document.addEventListener(
        "scholarbridge:language-changed",
        updateProgress
    );

    const languageObserver = new MutationObserver(
        updateProgress
    );

    languageObserver.observe(
        document.documentElement,
        {
            attributes: true,
            attributeFilter: ["lang"]
        }
    );

    // ======================================
    // 11. PUBLIC API
    // ======================================

    window.ScholarGuide = {
        getProgress: function () {
            return {
                completed: completedTasks.size,
                total: validTasks.size,
                tasks: [...completedTasks]
            };
        },

        resetChecklist,

        printGuide
    };

    // ======================================
    // 12. INITIALIZE
    // ======================================

    function initialize() {
        loadProgress();

        renderChecklist();

        get("guideChecklist").addEventListener(
            "change",
            handleTaskChange
        );

        get("resetGuideChecklist").addEventListener(
            "click",
            resetChecklist
        );

        get("printGuide").addEventListener(
            "click",
            printGuide
        );

        if (get("year")) {
            get("year").textContent =
                new Date().getFullYear();
        }

        console.log(
            "ScholarBridge application guide loaded!"
        );

        console.log(
            "Application preparation tasks:",
            validTasks.size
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
