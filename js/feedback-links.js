
/* ==========================================
   SCHOLARBRIDGE - SCHOLARSHIP REPORT LINKS
   ========================================== */

(function () {

    "use strict";

    function getLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage
                === "function"
        ) {

            return window.ScholarLanguage.getLanguage();

        }

        return document.documentElement.lang;

    }


    function getReportText() {

        return getLanguage() === "kn"

            ? "ತಪ್ಪಾದ ಮಾಹಿತಿಯನ್ನು ವರದಿ ಮಾಡಿ"

            : "Report Incorrect Information";

    }


    function enhanceScholarshipCards() {

        const cards = document.querySelectorAll(

            "[data-scholarship-id]"

        );

        cards.forEach(card => {

            const scholarshipId =

                card.dataset.scholarshipId;

            if (!scholarshipId) {

                return;

            }

            let link = card.querySelector(

                ".scholar-report-link"

            );

            if (!link) {

                link = document.createElement("a");

                link.className = "scholar-report-link";

                link.setAttribute(
                    "data-no-translate",
                    ""
                );

                const actions = card.querySelector(

                    ".card-actions, " +

                    ".scholarship-actions, " +

                    ".result-actions"

                ) || card;

                actions.appendChild(link);

            }

            const url =

                "feedback.html?category=scholarship_error" +

                "&scholarship=" +

                encodeURIComponent(scholarshipId);

            if (link.getAttribute("href") !== url) {

                link.setAttribute("href", url);

            }

            const text = getReportText();

            if (link.textContent !== text) {

                link.textContent = text;

            }

        });

    }


    let scheduled = false;


    function scheduleEnhancement() {

        if (scheduled) {

            return;

        }

        scheduled = true;

        requestAnimationFrame(() => {

            enhanceScholarshipCards();

            scheduled = false;

        });

    }


    function initialize() {

        enhanceScholarshipCards();

        const observer = new MutationObserver(

            scheduleEnhancement

        );

        observer.observe(

            document.body,

            {

                childList: true,

                subtree: true

            }

        );

        document.addEventListener(

            "scholarbridge:language-changed",

            scheduleEnhancement

        );

        const languageObserver =

            new MutationObserver(scheduleEnhancement);

        languageObserver.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );

        console.log(

            "ScholarBridge scholarship report links enabled!"

        );

    }


    window.ScholarFeedbackLinks = {

        refresh: enhanceScholarshipCards,

        getCount: () =>

            document.querySelectorAll(

                ".scholar-report-link"

            ).length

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
