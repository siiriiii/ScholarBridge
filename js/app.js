
// ======================================
// SCHOLARBRIDGE
// Main Application JavaScript
// ======================================


// ======================================
// 1. MOBILE NAVIGATION MENU
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("show")
        ) {

            navLinks.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.focus();

        }

    });

}


// ======================================
// 2. AUTOMATIC COPYRIGHT YEAR
// ======================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}


// ======================================
// 3. SCHOLARSHIP DATABASE
// ======================================

let scholarshipDatabase = [];

async function loadScholarships() {

    try {

        const response = await fetch(
            "data/scholarships.json",
            { cache: "no-store" }
        );

        if (!response.ok) {

            throw new Error(
                "Unable to load scholarship database. HTTP " +
                response.status
            );

        }

        const data = await response.json();

        if (!Array.isArray(data)) {

            throw new Error("Invalid scholarship database format");

        }

        const ids = new Set();

        for (const scholarship of data) {

            if (
                !scholarship.id ||
                !scholarship.name ||
                !Array.isArray(scholarship.states) ||
                !Array.isArray(scholarship.education)
            ) {

                throw new Error(
                    "Invalid scholarship record"
                );

            }

            if (ids.has(scholarship.id)) {

                throw new Error(
                    "Duplicate scholarship ID: " +
                    scholarship.id
                );

            }

            ids.add(scholarship.id);

        }

        scholarshipDatabase = data;

        console.log(
            "Scholarship database loaded successfully!"
        );

        console.log(
            "Total records:",
            scholarshipDatabase.length
        );

        displayDatabaseStatistics();

        return scholarshipDatabase;

    } catch (error) {

        console.error(
            "Database Error:",
            error.message
        );

        throw error;

    }

}


// ======================================
// 4. DATABASE STATISTICS
// ======================================

function displayDatabaseStatistics() {

    const karnatakaScholarships =
        scholarshipDatabase.filter(function (scholarship) {

            return scholarship.states.includes("Karnataka");

        });

    const centralScholarships =
        scholarshipDatabase.filter(function (scholarship) {

            return scholarship.states.includes("All India");

        });

    const verifiedScholarships =
        scholarshipDatabase.filter(function (scholarship) {

            return scholarship.reviewStatus === "Verified";

        });

    console.log(
        "Karnataka records:",
        karnatakaScholarships.length
    );

    console.log(
        "Central Government records:",
        centralScholarships.length
    );

    console.log(
        "Verified records:",
        verifiedScholarships.length
    );

    console.table(

        scholarshipDatabase.map(function (scholarship) {

            return {

                ID: scholarship.id,

                Name: scholarship.name,

                Provider: scholarship.provider,

                State: scholarship.states.join(", "),

                Status: scholarship.reviewStatus

            };

        })

    );

}


// ======================================
// 5. INITIALIZE APPLICATION
// ======================================

console.log("ScholarBridge loaded successfully!");

loadScholarships().catch(function () {

    console.error(
        "Scholarship information is currently unavailable."
    );

});
