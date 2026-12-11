// ==========================================
// SCHOLARBRIDGE - ADVANCED MATCHING ENGINE
// VERSION 4.0
// ==========================================

function normalizeValue(value) {
    return String(value ?? "")
        .trim()
        .toLowerCase();
}

function containsValue(array, value) {
    return Array.isArray(array) &&
        array.some(item =>
            normalizeValue(item) === normalizeValue(value)
        );
}

function isKnown(value) {
    return value != null &&
        !["", "other", "not sure", "unknown"]
            .includes(normalizeValue(value));
}

function isValidNumber(value, maximum = Infinity) {
    return isKnown(value) &&
        typeof value !== "boolean" &&
        Number.isFinite(Number(value)) &&
        Number(value) >= 0 &&
        Number(value) <= maximum;
}


// ==========================================
// 1. SCHOLARSHIP RELEVANCE SCORE
// ==========================================

function calculateRelevance(student, scholarship) {

    let score = 0;

    // Domicile relevance
    if (containsValue(scholarship.states, student.state)) {
        score += 30;
    } else if (containsValue(scholarship.states, "All India")) {
        score += 15;
    }

    // Education relevance
    if (containsValue(
        scholarship.education,
        student.education
    )) {
        score += 40;
    }

    // Course relevance
    if (containsValue(
        scholarship.eligibleCourses,
        student.course
    )) {
        score += 10;
    }

    // Category relevance
    if (containsValue(
        scholarship.eligibleCategories,
        student.category
    )) {
        score += 10;
    }

    // Institution relevance
    if (containsValue(
        scholarship.eligibleInstitutions,
        student.institution
    )) {
        score += 5;
    }

    // Gender relevance
    if (
        isKnown(student.gender) &&
        normalizeValue(scholarship.gender) ===
        normalizeValue(student.gender)
    ) {
        score += 5;
    }

    return Math.min(score, 100);
}


// ==========================================
// 2. INDIVIDUAL SCHOLARSHIP EVALUATION
// ==========================================

function evaluateScholarship(student, scholarship) {

    const passed = [];
    const failed = [];
    const pending = [];

    const relevanceScore = calculateRelevance(
        student,
        scholarship
    );

    function result(status) {

        return {
            scholarship,
            status,
            passed,
            failed,
            pending,
            relevanceScore
        };
    }


    // ======================================
    // 3. VERIFICATION SAFEGUARD
    // ======================================

    const verified =

        scholarship.currentYearVerified === true &&

        scholarship.matchingEnabled === true &&

        scholarship.productionReady === true &&

        scholarship.reviewStatus === "Verified" &&

        scholarship.academicYear === "2026-27";

    if (!verified) {

        pending.push(
            "Current academic-year eligibility requires official verification."
        );

        pending.push(
            "This record is provided for scholarship discovery only."
        );

        return result("review");
    }


    // ======================================
    // 4. CONDITION CHECKING HELPERS
    // ======================================

    function check(condition, label) {

        if (condition == null) {

            pending.push(
                label + ": additional information required."
            );

        } else if (condition === true) {

            passed.push(
                label + ": requirement satisfied."
            );

        } else {

            failed.push(
                label + ": requirement not satisfied."
            );
        }
    }

    function checkList(values, value, label) {

        if (!Array.isArray(values) || !values.length) {
            return;
        }

        check(
            isKnown(value)
                ? containsValue(values, value)
                : null,
            label
        );
    }

    function checkNumber(
        value,
        limit,
        comparison,
        label,
        maximum = Infinity
    ) {

        if (limit == null) return;

        if (!isValidNumber(limit, maximum)) {

            pending.push(
                label + ": stored rule requires correction."
            );

            return;
        }

        check(

            isValidNumber(value, maximum)

                ? comparison(
                    Number(value),
                    Number(limit)
                )

                : null,

            label
        );
    }


    // ======================================
    // 5. DOMICILE AND EDUCATION
    // ======================================

    if (!containsValue(
        scholarship.states,
        "All India"
    )) {

        checkList(
            scholarship.states,
            student.state,
            "Domicile state"
        );
    }

    checkList(
        scholarship.education,
        student.education,
        "Education level"
    );


    // ======================================
    // 6. CATEGORY ELIGIBILITY
    // ======================================

    checkList(
        scholarship.eligibleCategories,
        student.category,
        "Reservation category"
    );


    // ======================================
    // 7. GENDER ELIGIBILITY
    // ======================================

    const requiredGender = normalizeValue(
        scholarship.gender
    );

    if (
        requiredGender &&
        !["all", "any"].includes(requiredGender)
    ) {

        check(

            isKnown(student.gender)

                ? normalizeValue(student.gender) ===
                  requiredGender

                : null,

            "Gender eligibility"
        );
    }


    // ======================================
    // 8. CATEGORY-SPECIFIC INCOME LIMITS
    // ======================================

    let maximumIncome = scholarship.maximumIncome;

    const categoryLimits =
        scholarship.categoryIncomeLimits;

    if (
        categoryLimits &&
        typeof categoryLimits === "object"
    ) {

        const matchingCategory = Object.keys(
            categoryLimits
        ).find(key =>

            normalizeValue(key) ===
            normalizeValue(student.category)
        );

        if (matchingCategory) {

            maximumIncome =
                categoryLimits[matchingCategory];

        } else {

            maximumIncome = null;

            pending.push(
                "Category-specific income limit requires confirmation."
            );
        }
    }


    // ======================================
    // 9. MAXIMUM FAMILY INCOME
    // ======================================

    checkNumber(

        student.income,

        maximumIncome,

        (income, limit) =>

            scholarship.incomeExclusive === true

                ? income < limit

                : income <= limit,

        "Maximum family income"
    );


    // ======================================
    // 10. MINIMUM FAMILY INCOME
    // ======================================

    checkNumber(

        student.income,

        scholarship.minimumIncome,

        (income, limit) =>

            scholarship.minimumIncomeExclusive === true

                ? income > limit

                : income >= limit,

        "Minimum family income"
    );


    // ======================================
    // 11. ACADEMIC MARKS
    // ======================================

    checkNumber(

        student.marks,

        scholarship.minimumMarks,

        (marks, limit) => marks >= limit,

        "Academic marks",

        100
    );


    // ======================================
    // 12. BOARD PERCENTILE
    // ======================================

    checkNumber(

        student.percentile,

        scholarship.minimumPercentile,

        (percentile, limit) =>

            scholarship.percentileExclusive === true

                ? percentile > limit

                : percentile >= limit,

        "Board percentile",

        100
    );


    // ======================================
    // 13. COURSE AND INSTITUTION
    // ======================================

    checkList(
        scholarship.eligibleCourses,
        student.course,
        "Course eligibility"
    );

    checkList(
        scholarship.eligibleInstitutions,
        student.institution,
        "Institution eligibility"
    );

    checkList(
        scholarship.eligibleStudyYears,
        student.studyYear,
        "Year of study"
    );


    // ======================================
    // 14. ADMISSION TYPE AND QUOTA
    // ======================================

    const admissionKnown =

        isKnown(student.admission) &&

        normalizeValue(student.admission) !==
        "not applicable";

    if (
        scholarship.currentAdmissionRulesVerified
        === true
    ) {

        if (scholarship.eligibleAdmissionTypes?.length) {

            check(

                admissionKnown

                    ? containsValue(
                        scholarship.eligibleAdmissionTypes,
                        student.admission
                    )

                    : null,

                "Admission type"
            );
        }

        if (scholarship.excludedAdmissionTypes?.length) {

            check(

                admissionKnown

                    ? !containsValue(
                        scholarship.excludedAdmissionTypes,
                        student.admission
                    )

                    : null,

                "Admission quota restriction"
            );
        }

    } else if (
        scholarship.admissionRestrictionApplicable
        !== false
    ) {

        pending.push(
            "Official admission and quota restrictions require confirmation."
        );
    }


    // ======================================
    // 15. DISABILITY ELIGIBILITY
    // ======================================

    checkNumber(

        student.disabilityPercentage,

        scholarship.minimumDisabilityPercentage,

        (percentage, limit) => percentage >= limit,

        "Disability percentage",

        100
    );


    // ======================================
    // 16. SPECIAL BENEFICIARY CONDITIONS
    // ======================================

    const beneficiaryConditions = [

        {
            rule: "requiresFarmerFamily",
            field: "farmer",
            label: "Farmer family eligibility"
        },

        {
            rule: "requiresWorkerFamily",
            field: "worker",
            label: "Worker family eligibility"
        },

        {
            rule: "requiresDisability",
            field: "disability",
            label: "Disability eligibility"
        },

        {
            rule: "requiresMinority",
            field: "minority",
            label: "Minority community eligibility"
        },

        {
            rule: "requiresOrphan",
            field: "orphan",
            label: "Orphan beneficiary eligibility"
        },

        {
            rule: "requiresAICTEApproval",
            field: "aicte",
            label: "AICTE institution approval"
        }
    ];

    beneficiaryConditions.forEach(condition => {

        if (scholarship[condition.rule] === true) {

            check(

                student[condition.field] === true

                    ? true

                    : null,

                condition.label
            );
        }
    });


    // ======================================
    // 17. SCHOLARSHIP COMBINATION RULES
    // ======================================

    if (
        scholarship.allowsOtherScholarships === false
    ) {

        check(

            student.otherScholarship === true

                ? false

                : null,

            "Other scholarship restrictions"
        );
    }


    // ======================================
    // 18. HOSTEL RESTRICTIONS
    // ======================================

    if (
        scholarship.allowsGovernmentHostel === false
    ) {

        pending.push(
            "Confirm whether accommodation is government-funded."
        );
    }


    // ======================================
    // 19. APPLICATION AVAILABILITY
    // ======================================

    if (scholarship.applicationStatus !== "Open") {

        pending.push(
            "Application availability is not confirmed as open."
        );
    }


    // ======================================
    // 20. RULE COMPLETENESS SAFEGUARD
    // ======================================

    if (
        scholarship.eligibilityRulesComplete !== true
    ) {

        pending.push(
            "Remaining scheme-specific conditions require verification."
        );
    }


    // ======================================
    // 21. FINAL CLASSIFICATION
    // ======================================

    if (failed.length > 0) {

        return result("mismatch");
    }

    if (pending.length > 0 || passed.length === 0) {

        return result("review");
    }

    return result("potential");
}


// ==========================================
// 22. MATCH ALL SCHOLARSHIPS
// ==========================================

function matchScholarships(student, scholarships) {

    const priority = {
        potential: 0,
        review: 1,
        mismatch: 2
    };

    const results = scholarships.map(scholarship =>

        evaluateScholarship(student, scholarship)
    );

    results.sort((a, b) => {

        const statusDifference =

            priority[a.status] -
            priority[b.status];

        if (statusDifference !== 0) {

            return statusDifference;
        }

        const relevanceDifference =

            b.relevanceScore -
            a.relevanceScore;

        if (relevanceDifference !== 0) {

            return relevanceDifference;
        }

        return b.passed.length - a.passed.length;
    });

    return results;
}


// ==========================================
// 23. INITIALIZATION
// ==========================================

console.log(
    "ScholarBridge Advanced Matching Engine V4 loaded."
);