
// ==========================================
// SCHOLARBRIDGE - DOCUMENT CHECKLIST ENGINE
// ==========================================

(function () {

    "use strict";

    const STORAGE_KEY = "scholarbridge_document_progress";

    let database = [];

    let requiredDocuments = [];

    let completedDocuments = new Set();

    let databaseLoaded = false;

    const get = id => document.getElementById(id);


    // ======================================
    // 1. HELPER FUNCTIONS
    // ======================================

    function normalize(value) {

        return String(value ?? "")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");

    }

    function asArray(value) {

        return Array.isArray(value)
            ? value
            : [];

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


    // ======================================
    // 2. DOCUMENT NAME STANDARDIZATION
    // ======================================

    const documentAliases = {

        "aadhaar": "Aadhaar Card",

        "aadhar": "Aadhaar Card",

        "aadhar card": "Aadhaar Card",

        "aadhaar card": "Aadhaar Card",

        "income certificate": "Income Certificate",

        "family income certificate": "Income Certificate",

        "caste certificate": "Caste Certificate",

        "bonafide certificate": "Bonafide Certificate",

        "bona fide certificate": "Bonafide Certificate",

        "fee receipt": "Fee Receipt",

        "college fee receipt": "Fee Receipt",

        "admission letter": "Admission Letter",

        "domicile certificate": "Domicile Certificate",

        "residence certificate": "Residence Certificate",

        "disability certificate": "Disability Certificate",

        "passport size photo": "Passport-size Photograph",

        "passport size photograph": "Passport-size Photograph",

        "passport-size photograph": "Passport-size Photograph"

    };


    function standardizeDocument(name) {

        const cleaned = String(name ?? "")
            .trim()
            .replace(/\s+/g, " ");

        const key = normalize(cleaned);

        if (
            Object.prototype.hasOwnProperty.call(
                documentAliases,
                key
            )
        ) {

            return documentAliases[key];

        }

        return cleaned;

    }


    // ======================================
    // 3. LOAD CHECKLIST PROGRESS
    // ======================================

    function loadProgress() {

        try {

            const stored = localStorage.getItem(
                STORAGE_KEY
            );

            const parsed = JSON.parse(
                stored || "[]"
            );

            completedDocuments = new Set(

                asArray(parsed).filter(

                    item => typeof item === "string"

                )

            );

            get("storageWarning").hidden = true;

        } catch (error) {

            get("storageWarning").hidden = false;

            console.warn(
                "Unable to load document progress:",
                error.message
            );

        }

    }


    // ======================================
    // 4. SAVE CHECKLIST PROGRESS
    // ======================================

    function saveProgress() {

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify([...completedDocuments])

            );

            get("storageWarning").hidden = true;

        } catch (error) {

            get("storageWarning").hidden = false;

            console.warn(
                "Unable to save document progress:",
                error.message
            );

        }

    }


    // ======================================
    // 5. RETRIEVE SAVED SCHOLARSHIPS
    // ======================================

    function getSavedScholarships() {

        const ids = new Set(

            window.ScholarBookmarks.getSavedIds()

        );

        return database.filter(

            item => ids.has(item.id)

        );

    }


    // ======================================
    // 6. GENERATE COMBINED DOCUMENT LIST
    // ======================================

    function generateChecklist() {

        const savedScholarships = getSavedScholarships();

        const documentMap = new Map();

        let missingRequirements = 0;


        savedScholarships.forEach(scholarship => {

            const documents = asArray(

                scholarship.documents

            ).filter(

                item => typeof item === "string" &&
                        item.trim() !== ""

            );


            if (!documents.length) {

                missingRequirements++;

            }


            documents.forEach(documentName => {

                const name = standardizeDocument(
                    documentName
                );

                const key = normalize(name);

                if (!key) return;


                if (!documentMap.has(key)) {

                    documentMap.set(key, {

                        id: key,

                        name: name,

                        scholarships: []

                    });

                }


                const documentItem = documentMap.get(key);


                if (

                    !documentItem.scholarships.some(

                        item => item.id === scholarship.id

                    )

                ) {

                    documentItem.scholarships.push({

                        id: scholarship.id,

                        name: scholarship.name

                    });

                }

            });

        });


        requiredDocuments = [...documentMap.values()]

            .sort((a, b) =>

                a.name.localeCompare(b.name)

            );


        let sourceMessage =

            `Checklist generated from ` +

            `${savedScholarships.length} saved scholarship record(s).`;


        if (missingRequirements > 0) {

            sourceMessage +=

                ` ${missingRequirements} record(s) have no stored ` +

                `document list. Check their official portals.`;

        }


        const missingRecords =

            window.ScholarBookmarks.getSavedIds().length -

            savedScholarships.length;


        if (missingRecords > 0) {

            sourceMessage +=

                ` ${missingRecords} saved record(s) are unavailable ` +

                `in the current database.`;

        }


        get("scholarshipSource").textContent =

            sourceMessage;


        renderChecklist();

    }


    // ======================================
    // 7. UPDATE PREPARATION STATISTICS
    // ======================================

    function updateStatistics() {

        const total = requiredDocuments.length;

        const ready = requiredDocuments.filter(

            item => completedDocuments.has(item.id)

        ).length;

        const pending = total - ready;


        const percentage = total > 0

            ? Math.round((ready / total) * 100)

            : 0;


        get("totalDocuments").textContent = total;

        get("readyDocuments").textContent = ready;

        get("pendingDocuments").textContent = pending;

        get("progressPercentage").textContent =

            percentage + "%";


        get("progressFill").style.width =

            percentage + "%";


        get("documentProgress").setAttribute(

            "aria-valuenow",

            String(percentage)

        );


        if (total === 0) {

            get("progressMessage").textContent =

                "No document requirements available yet.";

        } else if (pending === 0) {

            get("progressMessage").textContent =

                "All listed documents are marked ready! " +

                "Verify official requirements before applying.";

        } else {

            get("progressMessage").textContent =

                `${ready} of ${total} documents prepared.`;

        }

    }


    // ======================================
    // 8. CREATE DOCUMENT CARD
    // ======================================

    function createDocumentCard(item, index) {

        const ready = completedDocuments.has(item.id);

        const checkboxId = `document-checkbox-${index}`;


        return `

            <article class="document-item ${ready ? "is-ready" : ""}">

                <input

                    type="checkbox"

                    id="${checkboxId}"

                    data-document-id="${escapeHTML(item.id)}"

                    ${ready ? "checked" : ""}

                >


                <div class="document-item-content">

                    <label for="${checkboxId}">

                        ${escapeHTML(item.name)}

                    </label>

                    <p>

                        Listed by ${item.scholarships.length}

                        saved scholarship record(s):

                    </p>

                    <div class="document-scholarship-tags">

                        ${item.scholarships.map(scholarship => `

                            <span class="document-scholarship-tag">

                                ${escapeHTML(scholarship.name)}

                            </span>

                        `).join("")}

                    </div>

                </div>


                <span class="document-status ${ready ? "ready" : ""}">

                    ${ready ? "✓ Ready" : "Pending"}

                </span>

            </article>

        `;

    }


    // ======================================
    // 9. EMPTY STATE
    // ======================================

    function displayEmptyState() {

        const hasSaved = getSavedScholarships().length > 0;


        get("documentList").innerHTML = `

            <div class="document-empty">

                <div class="document-empty-icon">

                    📋

                </div>

                <h2>

                    ${hasSaved

                        ? "No Stored Document Requirements"

                        : "Your Checklist Is Empty"

                    }

                </h2>

                <p>

                    ${hasSaved

                        ? "Check the official portals for the required documents."

                        : "Save scholarships to automatically generate your checklist."

                    }

                </p>

                <a href="${hasSaved ? "saved.html" : "scholarships.html"}">

                    ${hasSaved

                        ? "View Saved Scholarships"

                        : "Explore Scholarships"

                    } →

                </a>

            </div>

        `;

    }


    // ======================================
    // 10. RENDER DOCUMENT CHECKLIST
    // ======================================

    function renderChecklist() {

        if (!databaseLoaded) return;

        updateStatistics();


        const search = normalize(

            get("documentSearch").value

        );

        const filter = get("documentFilter").value;


        const results = requiredDocuments.filter(item => {

            const ready = completedDocuments.has(item.id);


            const searchableText = normalize(

                [

                    item.name,

                    ...item.scholarships.map(

                        scholarship => scholarship.name

                    )

                ].join(" ")

            );


            const searchMatches = search

                .split(/\s+/)

                .every(word =>

                    searchableText.includes(word)

                );


            const statusMatches =

                filter === "all" ||

                (filter === "ready" && ready) ||

                (filter === "pending" && !ready);


            return searchMatches && statusMatches;

        });


        get("documentResultCount").textContent =

            `${results.length} of ` +

            `${requiredDocuments.length} Documents`;


        if (!requiredDocuments.length) {

            displayEmptyState();

            return;

        }


        if (!results.length) {

            get("documentList").innerHTML = `

                <div class="document-empty">

                    <div class="document-empty-icon">

                        🔍

                    </div>

                    <h2>No Matching Documents</h2>

                    <p>

                        Try changing the search
                        or document status filter.

                    </p>

                </div>

            `;

            return;

        }


        get("documentList").innerHTML = results

            .map(createDocumentCard)

            .join("");

    }


    // ======================================
    // 11. UPDATE DOCUMENT STATUS
    // ======================================

    function handleDocumentChange(event) {

        const checkbox = event.target.closest(

            "input[data-document-id]"

        );

        if (!checkbox) return;


        const id = checkbox.dataset.documentId;


        if (checkbox.checked) {

            completedDocuments.add(id);

        } else {

            completedDocuments.delete(id);

        }


        saveProgress();


        // Update the existing card without losing focus.

        const card = checkbox.closest(".document-item");

        const status = card.querySelector(".document-status");


        card.classList.toggle(

            "is-ready",

            checkbox.checked

        );

        status.classList.toggle(

            "ready",

            checkbox.checked

        );

        status.textContent = checkbox.checked

            ? "✓ Ready"

            : "Pending";


        updateStatistics();


        // Refresh if the changed item no longer matches
        // the selected status filter.

        if (get("documentFilter").value !== "all") {

            renderChecklist();

            get("documentFilter").focus();

        }

    }


    // ======================================
    // 12. RESET CHECKLIST
    // ======================================

    function resetChecklist() {

        if (!databaseLoaded) return;

        if (!completedDocuments.size) return;


        const confirmed = window.confirm(

            "Reset all saved document preparation progress?"

        );

        if (!confirmed) return;


        completedDocuments.clear();

        saveProgress();

        renderChecklist();

    }


    // ======================================
    // 13. PRINT COMPLETE CHECKLIST
    // ======================================

    function printChecklist() {

        if (!databaseLoaded || !requiredDocuments.length) {

            window.alert(

                "Save scholarships with document requirements first."

            );

            return;

        }


        const previousSearch = get("documentSearch").value;

        const previousFilter = get("documentFilter").value;


        // Print the complete list, not just filtered items.

        get("documentSearch").value = "";

        get("documentFilter").value = "all";

        renderChecklist();


        try {

            window.print();

        } finally {

            get("documentSearch").value = previousSearch;

            get("documentFilter").value = previousFilter;

            renderChecklist();

        }

    }


    // ======================================
    // 14. LOAD SCHOLARSHIP DATABASE
    // ======================================

    async function loadDatabase() {

        try {

            if (!window.ScholarBookmarks) {

                throw new Error(

                    "Bookmark system is not loaded"

                );

            }


            const response = await fetch(

                "data/scholarships.json",

                { cache: "no-store" }

            );


            if (!response.ok) {

                throw new Error(

                    "Unable to load scholarship database"

                );

            }


            const data = await response.json();


            if (!Array.isArray(data)) {

                throw new Error(

                    "Invalid scholarship database format"

                );

            }


            database = data.filter(item =>

                item &&

                typeof item.id === "string" &&

                typeof item.name === "string"

            );


            databaseLoaded = true;

            generateChecklist();


            console.log(

                "Document checklist loaded successfully!"

            );

            console.log(

                "Saved scholarships:",

                getSavedScholarships().length

            );

            console.log(

                "Unique required documents:",

                requiredDocuments.length

            );


        } catch (error) {

            console.error(

                "Document checklist error:",

                error.message

            );


            get("scholarshipSource").textContent =

                "Unable to load scholarship records.";


            get("documentResultCount").textContent =

                "Checklist unavailable";


            get("documentList").innerHTML = `

                <div class="document-empty">

                    <h2>Unable to Load Checklist</h2>

                    <p>

                        Check that Live Server is running
                        and all required files are available.

                    </p>

                    <a href="saved.html">

                        Back to Saved Scholarships

                    </a>

                </div>

            `;

        }

    }


    // ======================================
    // 15. INITIALIZATION
    // ======================================

    function initialize() {

        loadProgress();


        get("documentList").addEventListener(

            "change",

            handleDocumentChange

        );


        get("documentSearch").addEventListener(

            "input",

            renderChecklist

        );


        get("documentFilter").addEventListener(

            "change",

            renderChecklist

        );


        get("resetChecklist").addEventListener(

            "click",

            resetChecklist

        );


        get("printChecklist").addEventListener(

            "click",

            printChecklist

        );


        // Update when scholarships are added or removed.

        document.addEventListener(

            "scholarbridge:bookmarks-changed",

            function () {

                if (databaseLoaded) {

                    generateChecklist();

                }

            }

        );


        // Synchronize progress between browser tabs.

        window.addEventListener("storage", event => {

            if (

                event.key === STORAGE_KEY ||

                event.key === null

            ) {

                loadProgress();

                renderChecklist();

            }

        });


        get("year").textContent =

            new Date().getFullYear();


        loadDatabase();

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
