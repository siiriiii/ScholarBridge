
// ==========================================
// SCHOLARBRIDGE - BOOKMARK SYSTEM
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY = "scholarbridge_bookmarks";

    let savedIds = new Set();

    let storageAvailable = true;


    // 1. LOAD SAVED SCHOLARSHIPS

    function loadBookmarks() {

        try {

            const stored = localStorage.getItem(
                STORAGE_KEY
            );

            const parsed = JSON.parse(
                stored || "[]"
            );

            savedIds = new Set(

                Array.isArray(parsed)

                    ? parsed.filter(
                        id => typeof id === "string"
                    )

                    : []

            );

        } catch (error) {

            storageAvailable = false;

            console.warn(
                "Bookmark storage unavailable:",
                error.message
            );

        }

    }


    // 2. SAVE BOOKMARKS

    function persistBookmarks() {

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify([...savedIds])

            );

            storageAvailable = true;

        } catch (error) {

            storageAvailable = false;

            console.warn(
                "Unable to persist bookmarks:",
                error.message
            );

        }

    }


    // 3. CHECK BOOKMARK STATUS

    function isSaved(id) {

        return savedIds.has(id);

    }


    // 4. GET ALL SAVED IDS

    function getSavedIds() {

        return [...savedIds];

    }


    // 5. TOGGLE BOOKMARK

    function toggleBookmark(id) {

        if (!id) return;

        let message;

        if (savedIds.has(id)) {

            savedIds.delete(id);

            message = "Scholarship removed from saved list";

        } else {

            savedIds.add(id);

            message = "Scholarship saved successfully";

        }

        persistBookmarks();

        updateBookmarkUI();

        showToast(

            storageAvailable

                ? message

                : message +
                  " for this page only. Browser storage unavailable."

        );

        document.dispatchEvent(

            new CustomEvent(
                "scholarbridge:bookmarks-changed"
            )

        );

    }


    // 6. UPDATE BUTTONS AND COUNTERS

    function updateBookmarkUI() {

        document.querySelectorAll(
            "[data-bookmark-id]"
        ).forEach(button => {

            const id = button.dataset.bookmarkId;

            const saved = isSaved(id);

            const label = saved
                ? "✓ Saved"
                : "☆ Save";

            if (button.textContent !== label) {

                button.textContent = label;

            }

            button.classList.toggle(
                "is-saved",
                saved
            );

            button.setAttribute(
                "aria-pressed",
                String(saved)
            );

            button.setAttribute(

                "aria-label",

                saved

                    ? "Remove saved scholarship"

                    : "Save scholarship"

            );

        });


        document.querySelectorAll(
            "[data-bookmark-count]"
        ).forEach(element => {

            const count = String(savedIds.size);

            if (element.textContent !== count) {

                element.textContent = count;

            }

        });

    }


    // 7. CREATE BOOKMARK BUTTONS

    function enhanceScholarshipCards() {

        document.querySelectorAll(
            "[data-scholarship-id]"
        ).forEach(card => {

            const id = card.dataset.scholarshipId;

            if (!id) return;

            if (
                card.querySelector(
                    "[data-bookmark-id]"
                )
            ) {

                return;

            }

            const button = document.createElement(
                "button"
            );

            button.type = "button";

            button.className = "bookmark-btn";

            button.dataset.bookmarkId = id;

            const actions = card.querySelector(

                ".card-actions, " +
                ".scholarship-actions, " +
                ".result-actions"

            );

            if (actions) {

                actions.appendChild(button);

            } else {

                card.appendChild(button);

            }

        });

        updateBookmarkUI();

    }


    // 8. NOTIFICATION MESSAGE

    let toastTimer;

    function showToast(message) {

        let toast = document.getElementById(
            "bookmarkToast"
        );

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "bookmarkToast";

            toast.className = "bookmark-toast";

            toast.setAttribute("role", "status");

            toast.setAttribute(
                "aria-live",
                "polite"
            );

            document.body.appendChild(toast);

        }

        toast.textContent = message;

        toast.classList.add("visible");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove("visible");

        }, 3000);

    }


    // 9. HANDLE BOOKMARK BUTTON CLICKS

    document.addEventListener("click", event => {

        const button = event.target.closest(
            "[data-bookmark-id]"
        );

        if (!button) return;

        toggleBookmark(
            button.dataset.bookmarkId
        );

    });


    // 10. SYNCHRONIZE BETWEEN BROWSER TABS

    window.addEventListener("storage", event => {

        if (
            event.key === STORAGE_KEY ||
            event.key === null
        ) {

            loadBookmarks();

            updateBookmarkUI();

            document.dispatchEvent(

                new CustomEvent(
                    "scholarbridge:bookmarks-changed"
                )

            );

        }

    });


    // 11. PUBLIC BOOKMARK FUNCTIONS

    window.ScholarBookmarks = {

        isSaved,

        getSavedIds,

        toggleBookmark,

        enhanceScholarshipCards

    };


    // 12. INITIALIZATION

    function initializeBookmarks() {

        loadBookmarks();

        enhanceScholarshipCards();

        const observer = new MutationObserver(() => {

            enhanceScholarshipCards();

        });

        observer.observe(document.body, {

            childList: true,

            subtree: true

        });

        console.log(
            "ScholarBridge bookmark system loaded!"
        );

    }


    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            initializeBookmarks

        );

    } else {

        initializeBookmarks();

    }

})();
