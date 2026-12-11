
// ==========================================
// SCHOLARBRIDGE - ELIGIBILITY APPLICATION
// ==========================================

const eligibilityForm =
    document.getElementById("eligibilityForm");

const educationInput =
    document.getElementById("education");

const studyYearInput =
    document.getElementById("studyYear");

const resultsSection =
    document.getElementById("results");

const resultSummary =
    document.getElementById("resultSummary");

const resultFilter =
    document.getElementById("resultFilter");

const resultMessage =
    document.getElementById("resultMessage");

let currentResults = [];
let submissionVersion = 0;


// ==========================================
// 1. EDUCATION YEAR OPTIONS
// ==========================================


const educationYears = {

    School: Array.from(
        { length: 10 },
        (_, i) => `Class ${i + 1}`
    ),

    PUC: [
        "Class 11 / 1st PUC",
        "Class 12 / 2nd PUC"
    ],

    ITI: [
        "1st Year",
        "2nd Year"
    ],

    Diploma: [
        "1st Year",
        "2nd Year",
        "3rd Year",
        "4th Year"
    ],

    Undergraduate: [
        "1st Year",
        "2nd Year",
        "3rd Year",
        "4th Year",
        "5th Year",
        "6th Year"
    ],

    Postgraduate: [
        "1st Year",
        "2nd Year",
        "3rd Year",
        "4th Year"
    ],

    PhD: [
        "1st Year",
        "2nd Year",
        "3rd Year",
        "4th Year",
        "5th Year",
        "6th Year",
        "7th Year or Above"
    ]

};


function updateStudyYears() {

    studyYearInput.replaceChildren(
        new Option("Select year or class", "")
    );

    const years =
        educationYears[educationInput.value] || [];

    years.forEach(year => {

        studyYearInput.add(
            new Option(year, year)
        );

    });

}

educationInput.addEventListener(
    "change",
    updateStudyYears
);


// ==========================================
// 2. COLLECT STUDENT INFORMATION
// ==========================================

function optionalNumber(id) {

    const value =
        document.getElementById(id).value;

    return value === "" ? null : Number(value);

}


function collectStudentData() {

    return {

        education: educationInput.value,

        course:
            document.getElementById("course").value,

        studyYear: studyYearInput.value,

        marks: optionalNumber("marks"),

        percentile: optionalNumber("percentile"),

        institution:
            document.getElementById("institution").value,

        admission:
            document.getElementById("admission").value,

        state:
            document.getElementById("state").value,

        category:
            document.getElementById("category").value || null,

        income: optionalNumber("income"),

        gender:
            document.getElementById("gender").value || null,

        farmer:
            document.getElementById("farmer").checked,

        worker:
            document.getElementById("worker").checked,

        disability:
            document.getElementById("disability").checked,

        minority:
            document.getElementById("minority").checked,

        orphan:
            document.getElementById("orphan").checked,

        hostel:
            document.getElementById("hostel").checked,

        otherScholarship:
            document.getElementById("otherScholarship").checked,

        aicte:
            document.getElementById("aicte").checked

    };

}



// ==========================================
// 3. SAFE HTML TEXT
// ==========================================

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

        if (url.protocol === "https:") {
            return url.href;
        }

    } catch (error) {
        return null;
    }

    return null;

}


// ==========================================
// 4. CREATE LIST ITEMS
// ==========================================

function createList(items, className) {

    if (!Array.isArray(items) || items.length === 0) {
        return "";
    }

    return `
        <ul class="${className}">
            ${items.map(item =>
                `<li>${escapeHTML(item)}</li>`
            ).join("")}
        </ul>
    `;

}


// ==========================================
// 5. CREATE SCHOLARSHIP CARDS
// ==========================================

function createScholarshipCard(result) {

    const scholarship = result.scholarship;

    const labels = {
        potential: "Potential Match",
        review: "Needs Review",
        mismatch: "Criteria Mismatch"
    };

    const officialURL =
        safeURL(scholarship.officialUrl);

    const sourceURL =
        safeURL(scholarship.sourceUrl);

    const deadline =
        scholarship.deadline ||
        "Check official portal";

    return `

        <article class="scholarship-card"
         data-scholarship-id="${escapeHTML(result.scholarship.id)}">

            <div class="scholarship-top">

                <span class="status-badge ${result.status}">
                    ${labels[result.status]}
                </span>

                <span class="state-badge">
                    ${escapeHTML(scholarship.states.join(", "))}
                </span>

            </div>

            <h3>
                ${escapeHTML(scholarship.name)}
            </h3>

            <p class="provider">
                ${escapeHTML(scholarship.provider)}
            </p>

            <p class="scholarship-description">
                ${escapeHTML(scholarship.description)}
            </p>

            <div class="scholarship-info">

                <div>
                    <strong>Benefits</strong>
                    <p>${escapeHTML(scholarship.benefits)}</p>
                </div>

                <div>
                    <strong>Deadline</strong>
                    <p>${escapeHTML(deadline)}</p>
                </div>

                <div>
                    <strong>Application Status</strong>
                    <p>
                        ${escapeHTML(
                            scholarship.applicationStatus ||
                            "Not verified"
                        )}
                    </p>
                </div>

                <div>
                    <strong>Education</strong>
                    <p>
                        ${escapeHTML(
                            scholarship.education.join(", ")
                        )}
                    </p>
                </div>

            </div>

            <div class="eligibility-reasons">

                ${result.passed.length > 0 ? `
                    <h4>Matching Criteria</h4>
                    ${createList(result.passed, "passed-list")}
                ` : ""}

                ${result.failed.length > 0 ? `
                    <h4>Criteria Mismatch</h4>
                    ${createList(result.failed, "failed-list")}
                ` : ""}

                ${result.pending.length > 0 ? `
                    <h4>Conditions to Verify</h4>
                    ${createList(result.pending, "pending-list")}
                ` : ""}

            </div>

            <details class="scholarship-details">

                <summary>
                    View Requirements and Documents
                </summary>

                <h4>Requirements</h4>

                ${createList(
                    scholarship.requirements,
                    "document-list"
                )}

                <h4>Documents to Prepare</h4>

                ${
                    scholarship.documents?.length
                        ? createList(
                            scholarship.documents,
                            "document-list"
                        )
                        : "<p>Check official guidelines.</p>"
                }

                <p class="verification-note">
                    Verification:
                    ${escapeHTML(scholarship.reviewStatus)}
                </p>

                <p class="verification-note">
                    Reference year:
                    ${escapeHTML(
                        scholarship.sourceYear ||
                        "Not established"
                    )}
                </p>

            </details>

            <div class="scholarship-actions">

                ${officialURL ? `
                    <a
                        href="${escapeHTML(officialURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="official-btn"
                    >
                        Visit Official Portal ↗
                    </a>
                ` : ""}

                ${sourceURL ? `
                    <a
                        href="${escapeHTML(sourceURL)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="source-btn"
                    >
                        Reference Source
                    </a>
                ` : ""}

            </div>

        </article>

    `;

}


// ==========================================
// 6. DISPLAY RESULT STATISTICS
// ==========================================

function updateStatistics(results) {

    const potential = results.filter(
        item => item.status === "potential"
    ).length;

    const review = results.filter(
        item => item.status === "review"
    ).length;

    const mismatch = results.filter(
        item => item.status === "mismatch"
    ).length;

    document.getElementById(
        "potentialCount"
    ).textContent = potential;

    document.getElementById(
        "reviewCount"
    ).textContent = review;

    document.getElementById(
        "mismatchCount"
    ).textContent = mismatch;

    resultMessage.textContent =
        `We checked ${results.length} scholarship records. ` +
        `${potential} potential matches and ${review} ` +
        `opportunities requiring further review were found.`;

}


// ==========================================
// 7. FILTER AND DISPLAY RESULTS
// ==========================================

function displayResults() {

    const filter = resultFilter.value;

    let filteredResults = currentResults;

    if (filter === "recommended") {

        filteredResults = currentResults.filter(
            result => result.status !== "mismatch"
        );

    } else if (filter !== "all") {

        filteredResults = currentResults.filter(
            result => result.status === filter
        );

    }

    if (filteredResults.length === 0) {

        resultSummary.innerHTML = `
            <div class="empty-results">

                <h3>No scholarships in this category</h3>

                <p>
                    Try another filter or review your details.
                    Our database is still being expanded.
                </p>

            </div>
        `;

        return;

    }

    resultSummary.innerHTML = filteredResults.map(
        createScholarshipCard
    ).join("");

}

resultFilter.addEventListener(
    "change",
    displayResults
);


// ==========================================
// 8. HANDLE FORM SUBMISSION
// ==========================================

eligibilityForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        if (!eligibilityForm.checkValidity()) {

            eligibilityForm.reportValidity();

            return;

        }

        const student = collectStudentData();

        if (
            student.income === null ||
            !Number.isFinite(student.income) ||
            student.income < 0
        ) {

            alert("Please enter a valid annual family income.");

            return;

        }

        const submitButton =
            eligibilityForm.querySelector(
                'button[type="submit"]'
            );

        const originalText =
            "Find Matching Scholarships →";

        const version = ++submissionVersion;

        submitButton.disabled = true;

        submitButton.textContent =
            "Checking Scholarships...";

        try {

            const scholarships =
                scholarshipDatabase.length > 0
                    ? scholarshipDatabase
                    : await loadScholarships();

            if (version !== submissionVersion) {
                return;
            }

            currentResults = matchScholarships(
                student,
                scholarships
            );

            resultFilter.value = "recommended";

            updateStatistics(currentResults);

            displayResults();

            resultsSection.hidden = false;

            resultsSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            console.log(
                "Scholarship matching completed successfully!"
            );

            console.log(
                "Scholarships checked:",
                currentResults.length
            );

        } catch (error) {

            if (version !== submissionVersion) {
                return;
            }

            console.error(
                "Matching error:",
                error.message
            );

            alert(
                "Unable to load scholarship results. " +
                "Please refresh the page and try again."
            );

        } finally {

            if (version === submissionVersion) {

                submitButton.disabled = false;

                submitButton.textContent = originalText;

            }

        }

    }
);


// ==========================================
// 9. RESET FORM
// ==========================================

eligibilityForm.addEventListener(
    "reset",
    function () {

        submissionVersion++;

        currentResults = [];

        resultsSection.hidden = true;

        resultSummary.replaceChildren();

        studyYearInput.replaceChildren(
            new Option("Select year or class", "")
        );

        resultFilter.value = "recommended";

        const submitButton =
            eligibilityForm.querySelector(
                'button[type="submit"]'
            );

        submitButton.disabled = false;

        submitButton.textContent =
            "Find Matching Scholarships →";

    }
);

updateStudyYears();

console.log("Eligibility application loaded successfully!");

// ==========================================
// SCHOLARBRIDGE - REPORT EXPORT INTEGRATION
// ==========================================

function initializeReportButtons() {

    const pdfButton = document.getElementById(
        "downloadPDF"
    );

    const csvButton = document.getElementById(
        "downloadCSV"
    );

    const printButton = document.getElementById(
        "printResults"
    );

    const reportScope = document.getElementById(
        "reportScope"
    );


    if (

        !pdfButton ||

        !csvButton ||

        !printButton ||

        !reportScope

    ) {

        return;

    }


    function canExport() {

        if (!window.ScholarReports) {

            alert("Report engine is not loaded.");

            return false;

        }

        if (

            !Array.isArray(currentResults) ||

            !currentResults.length

        ) {

            window.ScholarReports.notify(

                "Complete the eligibility checker first."

            );

            return false;

        }

        return true;

    }


    // DOWNLOAD PDF

    pdfButton.addEventListener("click", () => {

        if (!canExport()) return;

        window.ScholarReports.openReport(

            currentResults,

            reportScope.value,

            "Personalised Scholarship Report",

            true

        );

    });


    // DOWNLOAD CSV

    csvButton.addEventListener("click", () => {

        if (!canExport()) return;

        window.ScholarReports.exportCSV(

            currentResults,

            reportScope.value

        );

    });


    // PRINT REPORT

    printButton.addEventListener("click", () => {

        if (!canExport()) return;

        window.ScholarReports.openReport(

            currentResults,

            reportScope.value,

            "Personalised Scholarship Report",

            true

        );

    });


    console.log(

        "Scholarship report buttons initialized!"

    );

}


if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        initializeReportButtons

    );

} else {

    initializeReportButtons();

}
