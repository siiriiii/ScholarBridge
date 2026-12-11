
// ==========================================
// SCHOLARBRIDGE - COMPARISON ENGINE
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY = "scholarbridge_comparison";

    const MAX_COMPARE = 3;

    let selectedIds = new Set();

    let database = [];

    let databaseLoaded = false;

    let storageAvailable = true;

    let toastTimer;

    const get = id => document.getElementById(id);


    // ======================================
    // 1. HELPER FUNCTIONS
    // ======================================

    function asArray(value) {

        return Array.isArray(value) ? value : [];
    }

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            })[character]
        );
    }

    function safeURL(value) {

        try {

            const url = new URL(value);

            return url.protocol === "https:"
                ? url.href
                : "";

        } catch {

            return "";
        }
    }

    function formatIncome(value) {

        if (value == null || value === "") {

            return "Verify official criteria";
        }

        const amount = Number(value);

        if (!Number.isFinite(amount)) {

            return "Verify official criteria";
        }

        return "₹" + amount.toLocaleString("en-IN");
    }

    function displayValue(value) {

        if (value == null || value === "") {

            return "Verify official criteria";
        }

        return value;
    }

    function joinValues(value) {

        return asArray(value).join(", ") ||
            "Verify official criteria";
    }


    // ======================================
    // 2. LOAD COMPARISON STORAGE
    // ======================================

    function loadSelection() {

        try {

            const stored = localStorage.getItem(
                STORAGE_KEY
            );

            const values = JSON.parse(stored || "[]");

            selectedIds = new Set(

                asArray(values)

                    .filter(id =>
                        typeof id === "string"
                    )

                    .slice(0, MAX_COMPARE)
            );

            storageAvailable = true;

        } catch (error) {

            storageAvailable = false;

            console.warn(
                "Comparison storage unavailable:",
                error
            );
        }
    }


    // ======================================
    // 3. SAVE COMPARISON STORAGE
    // ======================================

    function saveSelection() {

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify([...selectedIds])
            );

            storageAvailable = true;

        } catch (error) {

            storageAvailable = false;

            console.warn(
                "Unable to save comparison:",
                error
            );
        }
    }


    // ======================================
    // 4. SHOW NOTIFICATION
    // ======================================

    function notify(message) {

        let toast = get("compareToast");

        if (!toast) {

            toast = document.createElement("div");

            toast.id = "compareToast";

            toast.className = "compare-toast";

            toast.setAttribute("role", "status");

            toast.setAttribute("aria-live", "polite");

            document.body.appendChild(toast);
        }

        toast.textContent = message;

        toast.hidden = false;

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {

            toast.hidden = true;

        }, 3000);
    }


    // ======================================
    // 5. ADD SCHOLARSHIP
    // ======================================

    function addScholarship(id) {

        if (typeof id !== "string" || !id) {

            return;
        }

        if (selectedIds.has(id)) {

            notify("Scholarship already selected.");

            return;
        }

        if (selectedIds.size >= MAX_COMPARE) {

            notify(
                "You can compare a maximum of 3 scholarships."
            );

            return;
        }

        selectedIds.add(id);

        saveSelection();

        selectionChanged();

        notify(

            storageAvailable

                ? "Scholarship added to comparison."

                : "Added for this page only. Browser storage is unavailable."
        );
    }


    // ======================================
    // 6. REMOVE SCHOLARSHIP
    // ======================================

    function removeScholarship(id) {

        if (!selectedIds.has(id)) {

            return;
        }

        selectedIds.delete(id);

        saveSelection();

        selectionChanged();

        notify("Scholarship removed from comparison.");
    }


    // ======================================
    // 7. TOGGLE SCHOLARSHIP
    // ======================================

    function toggleScholarship(id) {

        if (selectedIds.has(id)) {

            removeScholarship(id);

        } else {

            addScholarship(id);
        }
    }


    // ======================================
    // 8. CLEAR COMPARISON
    // ======================================

    function clearComparison() {

        if (!selectedIds.size) {

            return;
        }

        if (!window.confirm(
            "Remove all selected scholarships?"
        )) {

            return;
        }

        selectedIds.clear();

        saveSelection();

        selectionChanged();

        notify("Comparison cleared.");
    }


    // ======================================
    // 9. UPDATE BUTTONS AND COUNTERS
    // ======================================

    function updateComparisonUI() {

        document.querySelectorAll(
            "[data-compare-id]"
        ).forEach(button => {

            const id = button.dataset.compareId;

            const selected = selectedIds.has(id);

            const label = selected

                ? "✓ Added to Compare"

                : "＋ Compare";

            if (button.textContent !== label) {

                button.textContent = label;
            }

            button.classList.toggle(
                "is-compared",
                selected
            );

            button.setAttribute(
                "aria-pressed",
                String(selected)
            );
        });

        document.querySelectorAll(
            "[data-compare-count]"
        ).forEach(element => {

            const count = String(selectedIds.size);

            if (element.textContent !== count) {

                element.textContent = count;
            }
        });

        updateFloatingBar();
    }


    // ======================================
    // 10. AUTOMATICALLY ENHANCE CARDS
    // ======================================

    function enhanceScholarshipCards() {

        document.querySelectorAll(
            "[data-scholarship-id]"
        ).forEach(card => {

            const id = card.dataset.scholarshipId;

            if (!id) {

                return;
            }

            if (card.querySelector(
                "[data-compare-id]"
            )) {

                return;
            }

            const button =
                document.createElement("button");

            button.type = "button";

            button.className = "compare-btn";

            button.dataset.compareId = id;

            const actions = card.querySelector(

                ".card-actions, " +
                ".scholarship-actions, " +
                ".result-actions"
            ) || card;

            actions.appendChild(button);
        });

        updateComparisonUI();
    }


    // ======================================
    // 11. FLOATING COMPARISON BAR
    // ======================================

    function createFloatingBar() {

        // Do not display on comparison page.

        if (get("comparisonTable")) {

            return;
        }

        if (get("compareFloatingBar")) {

            return;
        }

        const bar = document.createElement("div");

        bar.id = "compareFloatingBar";

        bar.className = "compare-floating-bar";

        bar.hidden = true;

        bar.innerHTML = `

            <span id="floatingCompareCount">
                0 of 3 selected
            </span>

            <a href="compare.html">
                View Comparison →
            </a>
        `;

        document.body.appendChild(bar);
    }

    function updateFloatingBar() {

        const bar = get("compareFloatingBar");

        if (!bar) {

            return;
        }

        const label = get("floatingCompareCount");

        const text =
            `${selectedIds.size} of ${MAX_COMPARE} selected`;

        if (label.textContent !== text) {

            label.textContent = text;
        }

        bar.hidden = selectedIds.size === 0;
    }


    // ======================================
    // 12. GET SELECTED RECORDS
    // ======================================

    function getSelectedScholarships() {

        const recordsById = new Map(

            database.map(item => [
                item.id,
                item
            ])
        );

        return [...selectedIds]

            .map(id => recordsById.get(id))

            .filter(Boolean);
    }


    // ======================================
    // 13. CREATE DOCUMENT LIST
    // ======================================

    function createList(items) {

        const values = asArray(items);

        if (!values.length) {

            return "Verify official criteria";
        }

        return `

            <ul>

                ${values.map(item => `

                    <li>${escapeHTML(item)}</li>

                `).join("")}

            </ul>
        `;
    }


    // ======================================
    // 14. SCHOLARSHIP SELECTOR
    // ======================================

    function populateScholarshipSelector() {

        const selector = get("compareScholarshipSelect");

        if (!selector) {

            return;
        }

        selector.replaceChildren(

            new Option(
                "Select a scholarship",
                ""
            )
        );

        const sorted = [...database].sort(

            (a, b) => a.name.localeCompare(b.name)
        );

        sorted.forEach(item => {

            if (!selectedIds.has(item.id)) {

                selector.add(

                    new Option(
                        item.name,
                        item.id
                    )
                );
            }
        });

        const limitReached =
            selectedIds.size >= MAX_COMPARE;

        selector.disabled =
            limitReached || selector.options.length <= 1;

        get("addCompareScholarship").disabled =
            selector.disabled;
    }


    // ======================================
    // 15. RENDER SELECTED SCHOLARSHIPS
    // ======================================

    function renderSelectedScholarships(items) {

        const container = get("selectedScholarships");

        if (!items.length) {

            container.innerHTML = `

                <div class="compare-empty">

                    <div class="compare-empty-icon">
                        ⇄
                    </div>

                    <h3>No Scholarships Selected</h3>

                    <p>
                        Select scholarships from the dropdown
                        or add them from the Scholarship Explorer.
                    </p>

                    <a href="scholarships.html">
                        Explore Scholarships →
                    </a>

                </div>
            `;

            return;
        }

        container.innerHTML = items.map(item => `

            <article class="selected-scholarship">

                <span
                    class="selected-scholarship-icon"
                    aria-hidden="true">

                    🎓

                </span>

                <div class="selected-scholarship-info">

                    <h3>
                        ${escapeHTML(item.name)}
                    </h3>

                    <p>
                        ${escapeHTML(
                            item.provider || "Not specified"
                        )}
                    </p>

                </div>

                <button
                    type="button"
                    class="compare-remove-btn"
                    data-remove-compare="${escapeHTML(item.id)}"
                    aria-label="Remove ${escapeHTML(item.name)}">

                    Remove

                </button>

            </article>

        `).join("");
    }


    // ======================================
    // 16. CREATE COMPARISON ROW
    // ======================================

    function createRow(label, items, getter, isHTML = false) {

        return `

            <tr>

                <th scope="row">
                    ${escapeHTML(label)}
                </th>

                ${items.map(item => {

                    const value = getter(item);

                    return `

                        <td>
                            ${
                                isHTML
                                    ? value
                                    : escapeHTML(value)
                            }
                        </td>
                    `;

                }).join("")}

            </tr>
        `;
    }


    // ======================================
    // 17. OFFICIAL PORTAL LINKS
    // ======================================

    function createPortalLink(value, label) {

        const url = safeURL(value);

        if (!url) {

            return "Official link unavailable";
        }

        return `

            <a
                href="${escapeHTML(url)}"
                target="_blank"
                rel="noopener noreferrer">

                ${escapeHTML(label)} ↗

            </a>
        `;
    }


    // ======================================
    // 18. RENDER COMPARISON TABLE
    // ======================================

    function renderComparisonTable(items) {

        const container = get("comparisonTable");

        if (items.length < 2) {

            container.innerHTML = `

                <div class="compare-empty">

                    <div class="compare-empty-icon">
                        ⇄
                    </div>

                    <h3>
                        Select At Least Two Scholarships
                    </h3>

                    <p>
                        Add two or three scholarships to
                        view their details side by side.
                    </p>

                </div>
            `;

            return;
        }

        container.innerHTML = `

            <div
                class="compare-table-wrapper"
                tabindex="0"
                role="region"
                aria-label="Scholarship comparison table">

                <table class="compare-table">

                    <thead>

                        <tr>

                            <th scope="col">
                                Comparison Criteria
                            </th>

                            ${items.map(item => `

                                <th scope="col">

                                    ${escapeHTML(item.name)}

                                </th>

                            `).join("")}

                        </tr>

                    </thead>

                    <tbody>

                        ${createRow(
                            "Scholarship ID",
                            items,
                            item => item.id
                        )}

                        ${createRow(
                            "Provider",
                            items,
                            item => displayValue(item.provider)
                        )}

                        ${createRow(
                            "Scholarship Category",
                            items,
                            item => displayValue(item.category)
                        )}

                        ${createRow(
                            "Location",
                            items,
                            item => joinValues(item.states)
                        )}

                        ${createRow(
                            "Education Level",
                            items,
                            item => joinValues(item.education)
                        )}

                        ${createRow(
                            "Financial Benefits",
                            items,
                            item => displayValue(item.benefits)
                        )}

                        ${createRow(
                            "Stored Annual Income Limit",
                            items,
                            item => formatIncome(item.maximumIncome)
                        )}

                        ${createRow(
                            "Minimum Marks",
                            items,
                            item => item.minimumMarks != null
                                ? item.minimumMarks + "%"
                                : "Verify official criteria"
                        )}

                        ${createRow(
                            "Minimum Percentile",
                            items,
                            item => item.minimumPercentile != null
                                ? (
                                    item.percentileExclusive
                                        ? "Above "
                                        : "At least "
                                  ) + item.minimumPercentile
                                : "Verify official criteria"
                        )}

                        ${createRow(
                            "Gender Requirement",
                            items,
                            item => displayValue(item.gender)
                        )}

                        ${createRow(
                            "Eligible Reservation Categories",
                            items,
                            item => joinValues(item.eligibleCategories)
                        )}

                        ${createRow(
                            "Admission Type / Quota",
                            items,
                            item => joinValues(item.eligibleAdmissions)
                        )}

                        ${createRow(
                            "Eligible Institution Types",
                            items,
                            item => joinValues(item.eligibleInstitutions)
                        )}

                        ${createRow(
                            "Eligible Courses",
                            items,
                            item => joinValues(item.eligibleCourses)
                        )}

                        ${createRow(
                            "Eligibility Requirements",
                            items,
                            item => createList(item.requirements),
                            true
                        )}

                        ${createRow(
                            "Required Documents",
                            items,
                            item => createList(item.documents),
                            true
                        )}

                        ${createRow(
                            "Stored Application Deadline",
                            items,
                            item => item.deadline ||
                                "Check official portal"
                        )}

                        ${createRow(
                            "Application Status",
                            items,
                            item => item.reviewStatus === "Verified"
                                ? item.applicationStatus ||
                                  "Not confirmed"
                                : "Current status not verified"
                        )}

                        ${createRow(
                            "Reference Year",
                            items,
                            item => item.sourceYear ||
                                "Not specified"
                        )}

                        ${createRow(
                            "Verification Status",
                            items,
                            item => item.reviewStatus ||
                                "Verification required"
                        )}

                        ${createRow(
                            "Official Application Portal",
                            items,
                            item => createPortalLink(
                                item.officialUrl,
                                "Visit Official Portal"
                            ),
                            true
                        )}

                        ${createRow(
                            "Reference Source",
                            items,
                            item => createPortalLink(
                                item.sourceUrl,
                                "View Reference"
                            ),
                            true
                        )}

                    </tbody>

                </table>

            </div>
        `;
    }


    // ======================================
    // 19. RENDER COMPARISON PAGE
    // ======================================

    function renderComparisonPage() {

        if (!get("comparisonTable") ||
            !databaseLoaded) {

            return;
        }

        const items = getSelectedScholarships();

        get("compareSelectionCount").textContent =

            `${items.length} of ${MAX_COMPARE} selected`;

        get("clearComparison").disabled =
            selectedIds.size === 0;

        get("printComparison").disabled =
            items.length < 2;

        get("compareStorageWarning").hidden =
            storageAvailable;

        populateScholarshipSelector();

        renderSelectedScholarships(items);

        renderComparisonTable(items);
    }


    // ======================================
    // 20. HANDLE SELECTION CHANGES
    // ======================================

    function selectionChanged() {

        updateComparisonUI();

        renderComparisonPage();

        document.dispatchEvent(

            new CustomEvent(
                "scholarbridge:comparison-changed"
            )
        );
    }


    // ======================================
    // 21. LOAD SCHOLARSHIP DATABASE
    // ======================================

    async function loadDatabase() {

        try {

            const response = await fetch(

                "data/scholarships.json",

                { cache: "no-store" }
            );

            if (!response.ok) {

                throw new Error(
                    "Unable to load scholarship database."
                );
            }

            const data = await response.json();

            if (!Array.isArray(data)) {

                throw new Error(
                    "Invalid scholarship database."
                );
            }

            database = data.filter(item =>

                item &&

                typeof item.id === "string" &&

                typeof item.name === "string"
            );

            const validIds = new Set(

                database.map(item => item.id)
            );

            const previousSize = selectedIds.size;

            selectedIds = new Set(

                [...selectedIds].filter(

                    id => validIds.has(id)
                )
            );

            if (selectedIds.size !== previousSize) {

                saveSelection();
            }

            databaseLoaded = true;

            selectionChanged();

            console.log(
                "Scholarship comparison database loaded!"
            );

            console.log(
                "Available scholarships:",
                database.length
            );

        } catch (error) {

            console.error(
                "Comparison database error:",
                error
            );

            get("comparisonTable").innerHTML = `

                <div class="compare-empty">

                    <h3>Unable to Load Scholarships</h3>

                    <p>
                        Please check the scholarship database
                        and refresh this page.
                    </p>

                </div>
            `;

            get("selectedScholarships").textContent =
                "Scholarship database unavailable.";
        }
    }


    // ======================================
    // 22. COMPARISON PAGE EVENTS
    // ======================================

    function initializeComparisonPage() {

        if (!get("comparisonTable")) {

            return;
        }

        get("addCompareScholarship")
            .addEventListener("click", function () {

                const id =
                    get("compareScholarshipSelect").value;

                if (!id) {

                    notify("Please select a scholarship.");

                    return;
                }

                addScholarship(id);
            });

        get("clearComparison")
            .addEventListener(
                "click",
                clearComparison
            );

        get("printComparison")
            .addEventListener("click", function () {

                if (getSelectedScholarships().length < 2) {

                    notify(
                        "Select at least two scholarships."
                    );

                    return;
                }

                window.print();
            });

        loadDatabase();
    }


    // ======================================
    // 23. GLOBAL BUTTON EVENTS
    // ======================================

    document.addEventListener("click", function (event) {

        if (!(event.target instanceof Element)) {

            return;
        }

        const compareButton = event.target.closest(
            "[data-compare-id]"
        );

        if (compareButton) {

            toggleScholarship(
                compareButton.dataset.compareId
            );

            return;
        }

        const removeButton = event.target.closest(
            "[data-remove-compare]"
        );

        if (removeButton) {

            removeScholarship(
                removeButton.dataset.removeCompare
            );
        }
    });


    // ======================================
    // 24. SYNCHRONIZE BROWSER TABS
    // ======================================

    window.addEventListener("storage", function (event) {

        if (event.key === STORAGE_KEY ||
            event.key === null) {

            loadSelection();

            if (databaseLoaded) {

                const validIds = new Set(
                    database.map(item => item.id)
                );

                selectedIds = new Set(

                    [...selectedIds].filter(
                        id => validIds.has(id)
                    )
                );
            }

            selectionChanged();
        }
    });


    // ======================================
    // 25. PUBLIC COMPARISON API
    // ======================================

    window.ScholarCompare = {

        addScholarship,

        removeScholarship,

        toggleScholarship,

        clearComparison,

        getSelectedIds: function () {

            return [...selectedIds];
        },

        enhanceScholarshipCards
    };


    // ======================================
    // 26. INITIALIZE COMPARISON ENGINE
    // ======================================

    function initialize() {

        loadSelection();

        createFloatingBar();

        enhanceScholarshipCards();

        initializeComparisonPage();

        const observer = new MutationObserver(

            function () {

                enhanceScholarshipCards();
            }
        );

        observer.observe(document.body, {

            childList: true,

            subtree: true
        });

        const year = get("year");

        if (year) {

            const currentYear =
                String(new Date().getFullYear());

            if (year.textContent !== currentYear) {

                year.textContent = currentYear;
            }
        }

        console.log(
            "ScholarBridge comparison engine loaded!"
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
