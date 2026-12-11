
// ==========================================
// SCHOLARBRIDGE - SCHOLARSHIP EXPLORER
// ==========================================

let explorerDatabase = [];

const get = id => document.getElementById(id);

const scholarshipGrid = get("scholarshipGrid");

const searchInput = get("searchInput");

const stateFilter = get("stateFilter");

const educationFilter = get("educationFilter");

const categoryFilter = get("categoryFilter");

const providerFilter = get("providerFilter");

const admissionFilter = get("admissionFilter");

const genderFilter = get("genderFilter");

const sortFilter = get("sortFilter");


// 1. HELPER FUNCTIONS

function normalize(value) {

    return String(value ?? "")
        .trim()
        .toLowerCase();

}

function asArray(value) {

    return Array.isArray(value) ? value : [];

}

function includesValue(array, value) {

    return asArray(array).some(item =>
        normalize(item) === normalize(value)
    );

}

function isNational(item) {

    return asArray(item.states).some(state =>

        [
            "all india",
            "india",
            "all states",
            "nationwide",
            "all states and union territories"
        ].includes(normalize(state))

    );

}


// 2. SAFE TEXT AND LINKS

function safeText(value) {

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
            : null;

    } catch {

        return null;

    }

}


// 3. LOAD SCHOLARSHIP DATABASE

async function loadExplorerDatabase() {

    try {

        const response = await fetch(
            "data/scholarships.json",
            { cache: "no-store" }
        );

        if (!response.ok) {

            throw new Error(
                "Scholarship database could not be loaded"
            );

        }

        const data = await response.json();

        if (!Array.isArray(data)) {

            throw new Error(
                "Invalid scholarship database format"
            );

        }

        explorerDatabase = data.filter(item =>

            item &&
            typeof item.name === "string" &&
            Array.isArray(item.states) &&
            Array.isArray(item.education)

        );

        if (explorerDatabase.length !== data.length) {

            console.warn(
                "Some invalid scholarship records were skipped."
            );

        }

        updateStatistics();

        populateFilters();

        applyFilters();

        console.log(
            "Scholarship Explorer loaded successfully!"
        );

        console.log(
            "Total scholarship records:",
            explorerDatabase.length
        );

    } catch (error) {

        console.error(
            "Explorer error:",
            error.message
        );

        get("resultCount").textContent =
            "Unable to load scholarships";

        scholarshipGrid.innerHTML = `

            <div class="no-scholarships">

                <h3>Unable to load scholarship database</h3>

                <p>
                    Make sure Live Server is running
                    and scholarships.json is available.
                </p>

            </div>

        `;

    }

}


// 4. UPDATE STATISTICS

function updateStatistics() {

    const karnataka = explorerDatabase.filter(item =>

        includesValue(item.states, "Karnataka") &&
        !isNational(item)

    ).length;

    const national = explorerDatabase.filter(
        isNational
    ).length;

    get("totalScholarships").textContent =
        explorerDatabase.length;

    get("karnatakaScholarships").textContent =
        karnataka;

    get("nationalScholarships").textContent =
        national;

}


// 5. GENERATE FILTER OPTIONS

function populateFilters() {

    const categories = [

        ...new Set(

            explorerDatabase
                .map(item => item.category)
                .filter(Boolean)

        )

    ].sort();

    const providers = [

        ...new Set(

            explorerDatabase
                .map(item => item.provider)
                .filter(Boolean)

        )

    ].sort();

    categoryFilter.replaceChildren(
        new Option("All Categories", "all")
    );

    providerFilter.replaceChildren(
        new Option("All Providers", "all")
    );

    categories.forEach(category => {

        categoryFilter.add(
            new Option(category, category)
        );

    });

    providers.forEach(provider => {

        providerFilter.add(
            new Option(provider, provider)
        );

    });

}


// 6. ADMISSION FILTER

function matchesAdmission(item, admission) {

    if (admission === "all") {

        return true;

    }

    const allowed = asArray(
        item.eligibleAdmissions
    );

    // Keep records with unknown admission rules.

    if (
        allowed.length === 0 ||
        item.reviewStatus !== "Verified"
    ) {

        return true;

    }

    return includesValue(allowed, admission);

}


// 7. SEARCH AND FILTER SCHOLARSHIPS

function applyFilters() {

    const search = normalize(searchInput.value);

    const results = explorerDatabase.filter(item => {

        const searchableText = [

            item.name,

            item.provider,

            item.description,

            item.category,

            item.benefits,

            item.type,

            ...asArray(item.states),

            ...asArray(item.education),

            ...asArray(item.eligibleCategories),

            ...asArray(item.eligibleAdmissions),

            ...asArray(item.requirements)

        ].join(" ").toLowerCase();


        const searchMatches = search
            .split(/\s+/)
            .every(word =>
                searchableText.includes(word)
            );


        const stateMatches =

            stateFilter.value === "all" ||

            (
                stateFilter.value === "All India"
                    ? isNational(item)
                    : includesValue(
                        item.states,
                        stateFilter.value
                      ) && !isNational(item)
            );


        const educationMatches =

            educationFilter.value === "all" ||

            includesValue(
                item.education,
                educationFilter.value
            );


        const categoryMatches =

            categoryFilter.value === "all" ||

            normalize(item.category) ===
            normalize(categoryFilter.value);


        const providerMatches =

            providerFilter.value === "all" ||

            normalize(item.provider) ===
            normalize(providerFilter.value);


        const genderMatches =

            genderFilter.value === "all" ||

            normalize(item.gender) ===
            normalize(genderFilter.value);


        const admissionMatches = matchesAdmission(

            item,

            admissionFilter.value

        );


        return (

            searchMatches &&

            stateMatches &&

            educationMatches &&

            categoryMatches &&

            providerMatches &&

            genderMatches &&

            admissionMatches

        );

    });


    // SORT RESULTS

    if (sortFilter.value === "az") {

        results.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    } else if (sortFilter.value === "za") {

        results.sort((a, b) =>
            b.name.localeCompare(a.name)
        );

    } else if (sortFilter.value === "karnataka") {

        results.sort((a, b) =>

            Number(
                includesValue(b.states, "Karnataka")
            ) -

            Number(
                includesValue(a.states, "Karnataka")
            )

        );

    }

    get("admissionNotice").hidden =
        admissionFilter.value === "all";

    renderScholarships(results);

}


// 8. GENERATE REQUIREMENT LISTS

function createList(items) {

    if (!Array.isArray(items) || !items.length) {

        return "<p>Check official guidelines.</p>";

    }

    return `

        <ul>

            ${items.map(item =>

                `<li>${safeText(item)}</li>`

            ).join("")}

        </ul>

    `;

}


// 9. ADMISSION INFORMATION

function getAdmissionInformation(item) {

    const admissions = asArray(
        item.eligibleAdmissions
    );

    if (!admissions.length) {

        return "Admission quota rules require verification";

    }

    return admissions.join(", ") +

        (
            item.reviewStatus !== "Verified"
                ? " (unverified)"
                : ""
        );

}


// 10. CREATE SCHOLARSHIP CARDS

function createScholarshipCard(item) {

    const officialURL = safeURL(
        item.officialUrl
    );

    const sourceURL = safeURL(
        item.sourceUrl
    );

    const income =

        item.maximumIncome != null

            ? "₹" + Number(
                item.maximumIncome
              ).toLocaleString("en-IN")

            : "Check official criteria";


    const marks =

        item.minimumMarks != null

            ? item.minimumMarks + "%"

            : "Check official criteria";


    const percentile =

        item.minimumPercentile != null

            ? (
                item.percentileExclusive
                    ? "Above "
                    : "At least "
              ) + item.minimumPercentile

            : "Not specified";


    const location = isNational(item)

        ? "All India"

        : asArray(item.states).join(", ");


    const portalRecords = [

        "SCH006",
        "SCH014",
        "SCH015",
        "SCH016",
        "SCH017",
        "SCH019"

    ];

    const recordType = portalRecords.includes(item.id)

        ? "Portal / Department Listing"

        : "Scholarship / Assistance Record";


    return `

        <article class="explorer-card"
         data-scholarship-id="${safeText(item.id)}">

            <div class="explorer-card-top">

                <div class="scholarship-icon">
                    🎓
                </div>

                <span class="location-tag">
                    ${safeText(location)}
                </span>

            </div>

            <h3>${safeText(item.name)}</h3>

            <p class="card-provider">
                ${safeText(item.provider)}
            </p>

            <p class="card-description">
                ${safeText(item.description)}
            </p>


            <div class="card-info">

                <p>
                    <strong>Record Type:</strong>
                    ${safeText(recordType)}
                </p>

                <p>
                    <strong>Category:</strong>
                    ${safeText(item.category || "Not specified")}
                </p>

                <p>
                    <strong>Education:</strong>
                    ${safeText(
                        asArray(item.education).join(", ")
                    )}
                </p>

                <p>
                    <strong>Stored Income Limit:</strong>
                    ${safeText(income)}
                </p>

                <p>
                    <strong>Benefits:</strong>
                    ${safeText(
                        item.benefits ||
                        "Check official guidelines"
                    )}
                </p>

                <p>
                    <strong>Admission:</strong>
                    ${safeText(
                        getAdmissionInformation(item)
                    )}
                </p>

            </div>


            <div class="card-status">

                Application status:

                ${safeText(

                    item.reviewStatus === "Verified"

                        ? item.applicationStatus ||
                          "Not confirmed"

                        : "Current status not verified"

                )}

            </div>


            <details class="card-details">

                <summary>
                    View Eligibility and Documents
                </summary>


                <h4>Eligibility Information</h4>

                <p>
                    Minimum marks:
                    ${safeText(marks)}
                </p>

                <p>
                    Board percentile:
                    ${safeText(percentile)}
                </p>

                <p>
                    Gender:
                    ${safeText(
                        item.gender || "Not specified"
                    )}
                </p>

                <p>
                    Reservation categories:

                    ${safeText(

                        asArray(item.eligibleCategories).length

                            ? item.eligibleCategories.join(", ")

                            : "Check official criteria"

                    )}

                </p>

                <p>
                    Admission type:
                    ${safeText(
                        getAdmissionInformation(item)
                    )}
                </p>


                <h4>Requirements</h4>

                ${createList(item.requirements)}


                <h4>Required Documents</h4>

                ${createList(item.documents)}


                <h4>Application Information</h4>

                <p>
                    Stored deadline:

                    ${safeText(
                        item.deadline ||
                        "Check official portal"
                    )}

                </p>

                <p>
                    Reference year:

                    ${safeText(
                        item.sourceYear ||
                        "Not specified"
                    )}

                </p>

                <p>
                    Verification:

                    ${safeText(
                        item.reviewStatus ||
                        "Verification required"
                    )}

                </p>

            </details>


            <div class="card-actions">

                ${officialURL ? `

                    <a
                        href="${safeText(officialURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="portal-btn"
                    >
                        Official Portal ↗
                    </a>

                ` : ""}


                ${sourceURL ? `

                    <a
                        href="${safeText(sourceURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="reference-btn"
                    >
                        Reference Source
                    </a>

                ` : ""}

            </div>

        </article>

    `;

}


// 11. DISPLAY SCHOLARSHIPS

function renderScholarships(results) {

    get("resultCount").textContent =

        `${results.length} of ` +

        `${explorerDatabase.length} records found`;


    if (results.length === 0) {

        scholarshipGrid.innerHTML = `

            <div class="no-scholarships">

                <h2>No scholarships found</h2>

                <p>
                    Try a different search term
                    or clear the filters.
                </p>

                <p>
                    More scholarship records will be
                    added as they are verified.
                </p>

            </div>

        `;

        return;

    }


    scholarshipGrid.innerHTML = results

        .map(createScholarshipCard)

        .join("");

}


// 12. LIVE SEARCH

searchInput.addEventListener(
    "input",
    applyFilters
);


// 13. FILTER EVENTS

const filters = [

    stateFilter,

    educationFilter,

    categoryFilter,

    providerFilter,

    admissionFilter,

    genderFilter,

    sortFilter

];

filters.forEach(filter => {

    filter.addEventListener(
        "change",
        applyFilters
    );

});


// 14. CLEAR FILTERS

get("clearFilters").addEventListener(
    "click",
    function () {

        searchInput.value = "";

        filters.forEach(filter => {

            filter.value = "all";

        });

        sortFilter.value = "default";

        applyFilters();

    }
);


// 15. FOOTER YEAR

get("year").textContent =
    new Date().getFullYear();


// 16. START SCHOLARSHIP EXPLORER

loadExplorerDatabase();
