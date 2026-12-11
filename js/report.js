
// ==========================================
// SCHOLARBRIDGE - REPORT GENERATION ENGINE
// ==========================================

(function () {

    "use strict";

    let notificationTimer;

    // ======================================
    // HELPER FUNCTIONS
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

    function getDate() {

        return new Date().toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    function getFileDate() {

        const date = new Date();

        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0")
        ].join("-");
    }

    // ======================================
    // NOTIFICATION
    // ======================================

    function notify(message) {

        let notification = document.getElementById(
            "reportNotification"
        );

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "reportNotification";

            notification.setAttribute("role", "status");

            document.body.appendChild(notification);
        }

        notification.textContent = message;

        notification.hidden = false;

        clearTimeout(notificationTimer);

        notificationTimer = setTimeout(function () {

            notification.hidden = true;

        }, 4000);
    }

    // ======================================
    // NORMALIZE SCHOLARSHIP DATA
    // ======================================

    function normalizeRecord(record) {

        const item = record.scholarship || record;

        return {

            id: item.id || "",

            name: item.name || "Scholarship",

            provider: item.provider || "Not specified",

            description: item.description || "",

            category: item.category || "Not specified",

            states: asArray(item.states),

            education: asArray(item.education),

            benefits: item.benefits ||
                "Check official guidelines",

            maximumIncome: item.maximumIncome,

            minimumMarks: item.minimumMarks,

            minimumPercentile: item.minimumPercentile,

            percentileExclusive: item.percentileExclusive,

            gender: item.gender || "Verify official criteria",

            eligibleCategories: asArray(
                item.eligibleCategories
            ),

            eligibleAdmissions: asArray(
                item.eligibleAdmissions
            ),

            requirements: asArray(item.requirements),

            documents: asArray(item.documents),

            deadline: item.deadline ||
                "Check official portal",

            applicationStatus:

                item.reviewStatus === "Verified"

                    ? item.applicationStatus ||
                      "Not confirmed"

                    : "Current status not verified",

            reviewStatus: item.reviewStatus ||
                "Verification required",

            sourceYear: item.sourceYear ||
                "Not specified",

            officialUrl: safeURL(item.officialUrl),

            sourceUrl: safeURL(item.sourceUrl),

            status: record.scholarship

                ? record.status || "review"

                : "saved",

            passed: asArray(record.passed),

            failed: asArray(record.failed),

            pending: asArray(record.pending)
        };
    }

    // ======================================
    // STATUS LABELS
    // ======================================

    function getStatusLabel(status) {

        const labels = {

            potential: "Potential Match",

            review: "Needs Review",

            mismatch: "Criteria Mismatch",

            saved: "Saved Scholarship"
        };

        return labels[status] ||
            "Verification Required";
    }

    // ======================================
    // FILTER SCHOLARSHIP RECORDS
    // ======================================

    function filterRecords(records, scope) {

        const items = asArray(records)
            .filter(Boolean)
            .map(normalizeRecord);

        switch (scope) {

            case "recommended":

                return items.filter(item =>
                    item.status === "potential" ||
                    item.status === "review"
                );

            case "potential":

                return items.filter(item =>
                    item.status === "potential"
                );

            case "review":

                return items.filter(item =>
                    item.status === "review"
                );

            case "mismatch":

                return items.filter(item =>
                    item.status === "mismatch"
                );

            default:

                return items;
        }
    }

    // ======================================
    // CSV FORMATTING
    // ======================================

    function csvValue(value) {

        let text = String(value ?? "");

        // Prevent spreadsheet formula injection.

        if (/^[\s]*[=+\-@]/.test(text) ||
            /^[\t\r\n]/.test(text)) {

            text = "'" + text;
        }

        return '"' + text.replace(/"/g, '""') + '"';
    }

    // ======================================
    // FILE DOWNLOAD
    // ======================================

    function downloadFile(content, filename, type) {

        const blob = new Blob([content], {
            type: type
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;

        link.download = filename;

        document.body.appendChild(link);

        link.click();

        link.remove();

        setTimeout(function () {

            URL.revokeObjectURL(url);

        }, 3000);
    }

    // ======================================
    // EXPORT CSV
    // ======================================

    function exportCSV(records, scope = "all") {

        try {

            const items = filterRecords(records, scope);

            if (!items.length) {

                notify("No scholarships available to export.");

                return;
            }

            const headers = [

                "Scholarship ID",

                "Scholarship Name",

                "Provider",

                "Status",

                "Location",

                "Education",

                "Category",

                "Benefits",

                "Stored Income Limit",

                "Minimum Marks",

                "Minimum Percentile",

                "Gender Requirement",

                "Eligible Categories",

                "Admission Requirements",

                "Matching Conditions",

                "Criteria Mismatch",

                "Conditions to Verify",

                "Required Documents",

                "Eligibility Requirements",

                "Stored Deadline",

                "Application Status",

                "Verification Status",

                "Reference Year",

                "Official Portal",

                "Reference Source",

                "Disclaimer"
            ];

            const rows = items.map(item => [

                item.id,

                item.name,

                item.provider,

                getStatusLabel(item.status),

                item.states.join("; "),

                item.education.join("; "),

                item.category,

                item.benefits,

                formatIncome(item.maximumIncome),

                item.minimumMarks ??
                    "Verify official criteria",

                item.minimumPercentile != null

                    ? (
                        item.percentileExclusive
                            ? "Above "
                            : "At least "
                      ) + item.minimumPercentile

                    : "Verify official criteria",

                item.gender,

                item.eligibleCategories.join("; ") ||
                    "Verify official criteria",

                item.eligibleAdmissions.join("; ") ||
                    "Verify official admission rules",

                item.passed.join("; "),

                item.failed.join("; "),

                item.pending.join("; "),

                item.documents.join("; "),

                item.requirements.join("; "),

                item.deadline,

                item.applicationStatus,

                item.reviewStatus,

                item.sourceYear,

                item.officialUrl,

                item.sourceUrl,

                "Preliminary information. Verify current official requirements."
            ]);

            const csv = [headers, ...rows]
                .map(row => row.map(csvValue).join(","))
                .join("\r\n");

            downloadFile(

                "\uFEFF" + csv,

                "ScholarBridge-Report-" +
                    getFileDate() + ".csv",

                "text/csv;charset=utf-8;"
            );

            notify(
                "CSV download started for " +
                items.length +
                " scholarship record(s)."
            );

            console.log("CSV export completed.");

        } catch (error) {

            console.error("CSV export error:", error);

            notify("Unable to download CSV report.");
        }
    }

    // ======================================
    // CREATE INFORMATION LIST
    // ======================================

    function createList(items, heading) {

        if (!items.length) {
            return "";
        }

        return `
            <h4>${escapeHTML(heading)}</h4>

            <ul>
                ${items.map(item => `
                    <li>${escapeHTML(item)}</li>
                `).join("")}
            </ul>
        `;
    }

    // ======================================
    // CREATE TABLE ROW
    // ======================================

    function tableRow(label, value) {

        return `
            <tr>
                <th>${escapeHTML(label)}</th>
                <td>${escapeHTML(value)}</td>
            </tr>
        `;
    }

    // ======================================
    // CREATE REPORT CARD
    // ======================================

    function createReportCard(item, index) {

        const officialLink = item.officialUrl

            ? `
                <p>
                    <strong>Official Portal:</strong>

                    <a href="${escapeHTML(item.officialUrl)}">
                        ${escapeHTML(item.officialUrl)}
                    </a>
                </p>
              `

            : "";

        const sourceLink = item.sourceUrl

            ? `
                <p>
                    <strong>Reference Source:</strong>

                    <a href="${escapeHTML(item.sourceUrl)}">
                        ${escapeHTML(item.sourceUrl)}
                    </a>
                </p>
              `

            : "";

        return `

            <article class="scholarship-card">

                <div class="card-heading">

                    <h2>
                        ${index + 1}.
                        ${escapeHTML(item.name)}
                    </h2>

                    <span class="status">
                        ${escapeHTML(
                            getStatusLabel(item.status)
                        )}
                    </span>

                </div>

                <p class="provider">
                    ${escapeHTML(item.provider)}
                </p>

                <p>
                    ${escapeHTML(item.description)}
                </p>

                <table>

                    ${tableRow(
                        "Location",
                        item.states.join(", ") ||
                        "Verify official criteria"
                    )}

                    ${tableRow(
                        "Education",
                        item.education.join(", ") ||
                        "Verify official criteria"
                    )}

                    ${tableRow(
                        "Category",
                        item.category
                    )}

                    ${tableRow(
                        "Benefits",
                        item.benefits
                    )}

                    ${tableRow(
                        "Stored Income Limit",
                        formatIncome(item.maximumIncome)
                    )}

                    ${tableRow(
                        "Minimum Marks",
                        item.minimumMarks != null
                            ? item.minimumMarks + "%"
                            : "Verify official criteria"
                    )}

                    ${tableRow(
                        "Minimum Percentile",
                        item.minimumPercentile != null
                            ? (
                                item.percentileExclusive
                                    ? "Above "
                                    : "At least "
                              ) + item.minimumPercentile
                            : "Verify official criteria"
                    )}

                    ${tableRow(
                        "Gender",
                        item.gender
                    )}

                    ${tableRow(
                        "Eligible Categories",
                        item.eligibleCategories.join(", ") ||
                        "Verify official criteria"
                    )}

                    ${tableRow(
                        "Admission Requirements",
                        item.eligibleAdmissions.join(", ") ||
                        "Verify official admission rules"
                    )}

                    ${tableRow(
                        "Stored Deadline",
                        item.deadline
                    )}

                    ${tableRow(
                        "Application Status",
                        item.applicationStatus
                    )}

                    ${tableRow(
                        "Verification Status",
                        item.reviewStatus
                    )}

                    ${tableRow(
                        "Reference Year",
                        item.sourceYear
                    )}

                </table>

                ${createList(
                    item.passed,
                    "Matching Conditions"
                )}

                ${createList(
                    item.failed,
                    "Criteria Mismatch"
                )}

                ${createList(
                    item.pending,
                    "Conditions to Verify"
                )}

                ${createList(
                    item.requirements,
                    "Eligibility Requirements"
                )}

                ${createList(
                    item.documents,
                    "Required Documents"
                )}

                ${!item.documents.length
                    ? "<p>Verify document requirements through the official portal.</p>"
                    : ""
                }

                <div class="official-links">

                    ${officialLink}

                    ${sourceLink}

                </div>

            </article>
        `;
    }

    // ======================================
    // CREATE PRINTABLE REPORT
    // ======================================

    function createReportHTML(items, title) {

        return `
<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <meta name="viewport"
          content="width=device-width, initial-scale=1.0">

    <title>ScholarBridge - ${escapeHTML(title)}</title>

    <style>

        * {
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            margin: 0;
            background: #e2e8f0;
            color: #334155;
            line-height: 1.6;
            font-size: 13px;
        }

        .toolbar {
            background: #14283e;
            padding: 16px;
            text-align: center;
        }

        .toolbar button {
            padding: 12px 22px;
            background: #0f766e;
            color: white;
            border: none;
            border-radius: 7px;
            font-weight: bold;
            cursor: pointer;
        }

        .toolbar p {
            color: white;
            margin-bottom: 0;
            font-size: 12px;
        }

        .report {
            max-width: 900px;
            margin: 25px auto;
            padding: 35px;
            background: white;
        }

        .brand {
            font-size: 30px;
            font-weight: bold;
            color: #14283e;
        }

        .brand span {
            color: #0f766e;
        }

        .tagline {
            font-size: 11px;
            color: #64748b;
            letter-spacing: 2px;
        }

        .report-header {
            background: #14283e;
            color: white;
            border-radius: 8px;
            padding: 25px;
            margin: 20px 0;
        }

        .report-header h1 {
            font-size: 25px;
            margin: 0 0 10px;
        }

        .report-header p {
            margin: 5px 0;
        }

        .statistics {
            display: grid;
            grid-template-columns:
                repeat(3, minmax(0, 1fr));
            gap: 12px;
            margin: 20px 0;
        }

        .stat {
            background: #f0fdfa;
            border: 1px solid #ccfbf1;
            border-radius: 8px;
            padding: 15px;
            text-align: center;
        }

        .stat strong {
            display: block;
            font-size: 25px;
            color: #0f766e;
        }

        .disclaimer {
            background: #fffbeb;
            border-left: 4px solid #d97706;
            padding: 15px;
            margin: 20px 0;
        }

        .scholarship-card {
            border: 1px solid #cbd5e1;
            border-radius: 8px;
            padding: 20px;
            margin: 20px 0;
        }

        .card-heading {
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: flex-start;
            gap: 10px;
        }

        .card-heading h2 {
            font-size: 19px;
            color: #14283e;
            margin: 0;
        }

        .status {
            background: #f1f5f9;
            color: #334155;
            padding: 5px 10px;
            border-radius: 5px;
            font-size: 11px;
            font-weight: bold;
        }

        .provider {
            color: #0f766e;
            font-weight: bold;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin: 15px 0;
        }

        th, td {
            border: 1px solid #cbd5e1;
            padding: 8px;
            text-align: left;
            vertical-align: top;
            overflow-wrap: anywhere;
        }

        th {
            width: 33%;
            background: #f8fafc;
        }

        h4 {
            color: #14283e;
            margin-bottom: 6px;
        }

        ul {
            padding-left: 20px;
        }

        li {
            margin-bottom: 5px;
        }

        a {
            color: #0f766e;
            overflow-wrap: anywhere;
        }

        .official-links {
            font-size: 11px;
        }

        footer {
            border-top: 1px solid #cbd5e1;
            padding-top: 15px;
            margin-top: 30px;
            text-align: center;
            color: #64748b;
            font-size: 11px;
        }

        @media (max-width: 650px) {

            .report {
                margin: 0;
                padding: 15px;
            }

            .statistics {
                gap: 6px;
            }

            .stat {
                padding: 8px;
                font-size: 11px;
            }

            .scholarship-card {
                padding: 12px;
            }
        }

        @page {
            size: A4;
            margin: 14mm;
        }

        @media print {

            body {
                background: white;
                font-size: 11px;
                print-color-adjust: exact;
                -webkit-print-color-adjust: exact;
            }

            .toolbar {
                display: none !important;
            }

            .report {
                max-width: none;
                margin: 0;
                padding: 0;
            }

            .report-header,
            .statistics,
            .card-heading,
            tr,
            li {
                break-inside: avoid;
            }

            h2, h4 {
                break-after: avoid;
            }
        }

    </style>

</head>

<body>

    <div class="toolbar">

        <button id="printReportButton">
            Print / Save as PDF
        </button>

        <p>
            Select Save as PDF in the print settings
            to download your report.
        </p>

    </div>

    <main class="report">

        <div class="brand">
            Scholar<span>Bridge</span>
        </div>

        <div class="tagline">
            EDUCATION FOR EVERYONE
        </div>

        <section class="report-header">

            <h1>${escapeHTML(title)}</h1>

            <p>Generated on: ${escapeHTML(getDate())}</p>

            <p>
                Scholarship information and
                application preparation.
            </p>

        </section>

        <section class="statistics">

            <div class="stat">

                <strong>${items.length}</strong>

                Scholarship Records

            </div>

            <div class="stat">

                <strong>
                    ${items.filter(item =>
                        item.reviewStatus !== "Verified"
                    ).length}
                </strong>

                Unverified Records

            </div>

            <div class="stat">

                <strong>
                    ${items.filter(item =>
                        item.documents.length > 0
                    ).length}
                </strong>

                Records with Document Lists

            </div>

        </section>

        <div class="disclaimer">

            <strong>Important:</strong>

            Scholarship information is preliminary.
            Verify current eligibility, application
            deadlines, benefits and documents through
            official scholarship portals.

            This report is not an official
            eligibility certificate.

        </div>

        ${items.map(createReportCard).join("")}

        <footer>

            <strong>ScholarBridge</strong>

            <p>
                Free and independent community initiative.
            </p>

            <p>
                Not affiliated with any government department.
            </p>

            <p>
                © ${new Date().getFullYear()} ScholarBridge
            </p>

        </footer>

    </main>

</body>

</html>
        `;
    }

    // ======================================
    // OPEN PDF / PRINT REPORT
    // ======================================

    function openReport(

        records,

        scope = "all",

        title = "Scholarship Report",

        autoPrint = false

    ) {

        const items = filterRecords(records, scope);

        if (!items.length) {

            notify("No scholarships available for this report.");

            return;
        }

        const reportWindow = window.open("", "_blank");

        if (!reportWindow) {

            notify("Please allow browser pop-ups.");

            return;
        }

        try {

            reportWindow.document.open();

            reportWindow.document.write(
                createReportHTML(items, title)
            );

            reportWindow.document.close();

            const printButton =
                reportWindow.document.getElementById(
                    "printReportButton"
                );

            printButton.addEventListener("click", function () {

                reportWindow.focus();

                reportWindow.print();
            });

            if (autoPrint) {

                reportWindow.setTimeout(function () {

                    if (!reportWindow.closed) {

                        reportWindow.focus();

                        reportWindow.print();
                    }

                }, 500);
            }

            notify("Scholarship report opened.");

            console.log("Printable report generated.");

        } catch (error) {

            reportWindow.close();

            console.error("Report generation error:", error);

            notify("Unable to generate scholarship report.");
        }
    }

    // ======================================
    // EXPOSE REPORT ENGINE
    // ======================================

    window.ScholarReports = {

        exportCSV: exportCSV,

        openReport: openReport,

        notify: notify
    };

    console.log(
        "ScholarBridge report engine loaded successfully!"
    );

})();
