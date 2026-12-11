
/* ==========================================
   SCHOLARBRIDGE - DISCLAIMER ENGINE
   ========================================== */

(function () {

    "use strict";

    const LAST_UPDATED = "2026-12-11";

    const get = id => document.getElementById(id);

    const sectionsContainer = get("disclaimerSections");
    const contentsContainer = get("disclaimerContents");

    if (!sectionsContainer || !contentsContainer) {
        return;
    }


    /* ======================================
       1. DISCLAIMER CONTENT
       ====================================== */

    const disclaimers = [

        {
            id: "general",

            en: {
                title: "General Disclaimer",

                paragraphs: [
                    "ScholarBridge is an independent educational initiative developed to help students discover scholarship opportunities and understand preliminary eligibility requirements.",

                    "The information provided on this website is intended for general educational and informational purposes.",

                    "ScholarBridge provides guidance and recommendations but does not replace official scholarship notifications, institutional advice or decisions made by authorised scholarship providers."
                ]
            },

            kn: {
                title: "ಸಾಮಾನ್ಯ ಹಕ್ಕು ನಿರಾಕರಣೆ",

                paragraphs: [
                    "ScholarBridge ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಉಪಕ್ರಮವಾಗಿದೆ.",

                    "ಈ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೀಡಿರುವ ಮಾಹಿತಿಯು ಸಾಮಾನ್ಯ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮಾಹಿತಿ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಮಾತ್ರವಾಗಿದೆ.",

                    "ScholarBridge ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಶಿಫಾರಸುಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ. ಇದು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಧಿಸೂಚನೆಗಳು ಅಥವಾ ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರಗಳ ನಿರ್ಧಾರಗಳಿಗೆ ಪರ್ಯಾಯವಲ್ಲ."
                ]
            }
        },


        {
            id: "government",

            en: {
                title: "Government Affiliation",

                paragraphs: [
                    "ScholarBridge is not an official website of the Government of India, Government of Karnataka or any government scholarship department.",

                    "The platform is not a scholarship approval authority and does not claim official government endorsement or partnership.",

                    "References to NSP, SSP, AICTE and other government schemes are provided for educational and informational purposes.",

                    "Students must refer to the respective official authorities for government services and scholarship decisions."
                ]
            },

            kn: {
                title: "ಸರ್ಕಾರದೊಂದಿಗೆ ಸಂಬಂಧ",

                paragraphs: [
                    "ScholarBridge ಭಾರತ ಸರ್ಕಾರ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ ಅಥವಾ ಯಾವುದೇ ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಇಲಾಖೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ.",

                    "ಈ ವೇದಿಕೆಯು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನಾ ಪ್ರಾಧಿಕಾರವಲ್ಲ ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಅನುಮೋದನೆ ಅಥವಾ ಪಾಲುದಾರಿಕೆಯನ್ನು ಪ್ರತಿಪಾದಿಸುವುದಿಲ್ಲ.",

                    "NSP, SSP, AICTE ಮತ್ತು ಇತರ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಉಲ್ಲೇಖಗಳನ್ನು ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮಾಹಿತಿ ಉದ್ದೇಶಗಳಿಗಾಗಿ ನೀಡಲಾಗಿದೆ.",

                    "ಸರ್ಕಾರಿ ಸೇವೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿರ್ಧಾರಗಳಿಗಾಗಿ ವಿದ್ಯಾರ್ಥಿಗಳು ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಪ್ರಾಧಿಕಾರಗಳನ್ನು ಸಂಪರ್ಕಿಸಬೇಕು."
                ]
            }
        },


        {
            id: "eligibility",

            en: {
                title: "Scholarship Eligibility Results",

                paragraphs: [
                    "The ScholarBridge eligibility checker compares student information with scholarship requirements available in its database.",

                    "Results are preliminary recommendations based on the information entered by the student and the available scholarship records.",

                    "A potential match does not guarantee official eligibility, selection or approval.",

                    "A result indicating that requirements are not matched does not constitute an official scholarship rejection.",

                    "Students should verify all eligibility conditions with the respective scholarship provider before making application decisions."
                ]
            },

            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು",

                paragraphs: [
                    "ScholarBridge ಅರ್ಹತಾ ಪರಿಶೀಲಕವು ವಿದ್ಯಾರ್ಥಿಗಳ ಮಾಹಿತಿಯನ್ನು ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.",

                    "ಫಲಿತಾಂಶಗಳು ವಿದ್ಯಾರ್ಥಿಗಳು ನಮೂದಿಸಿದ ಮಾಹಿತಿ ಮತ್ತು ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳ ಆಧಾರದ ಮೇಲಿನ ಪ್ರಾಥಮಿಕ ಶಿಫಾರಸುಗಳಾಗಿವೆ.",

                    "ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆಯು ಅಧಿಕೃತ ಅರ್ಹತೆ, ಆಯ್ಕೆ ಅಥವಾ ಅನುಮೋದನೆಯನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

                    "ಹೊಂದಾಣಿಕೆಯಾಗದ ಫಲಿತಾಂಶವು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿರಾಕರಣೆಯಲ್ಲ.",

                    "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ನಿರ್ಧಾರವನ್ನು ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ವಿದ್ಯಾರ್ಥಿಗಳು ಎಲ್ಲಾ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಸಂಬಂಧಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೂರೈಕೆದಾರರಿಂದ ಪರಿಶೀಲಿಸಬೇಕು."
                ]
            }
        },


        {
            id: "database",

            en: {
                title: "Database Accuracy and Updates",

                paragraphs: [
                    "ScholarBridge aims to organise useful scholarship information from available references and official scheme resources.",

                    "Scholarship requirements, income limits, reservation categories, benefit amounts and application deadlines may change over time.",

                    "Some records may contain historical information, incomplete details or requirements that have not yet been verified.",

                    "A missing eligibility condition should not be interpreted as an unrestricted condition.",

                    "Scholarships marked as requiring verification must be checked against current official notifications.",

                    "If any information on ScholarBridge differs from an applicable official notification, the official notification should be followed."
                ]
            },

            kn: {
                title: "ಡೇಟಾಬೇಸ್ ನಿಖರತೆ ಮತ್ತು ನವೀಕರಣಗಳು",

                paragraphs: [
                    "ಲಭ್ಯವಿರುವ ಉಲ್ಲೇಖಗಳು ಮತ್ತು ಅಧಿಕೃತ ಯೋಜನೆಯ ಸಂಪನ್ಮೂಲಗಳಿಂದ ಉಪಯುಕ್ತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯನ್ನು ಸಂಘಟಿಸುವುದು ScholarBridge ನ ಗುರಿಯಾಗಿದೆ.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳು, ಆದಾಯ ಮಿತಿಗಳು, ಮೀಸಲಾತಿ ವರ್ಗಗಳು, ಪ್ರಯೋಜನದ ಮೊತ್ತಗಳು ಮತ್ತು ಅರ್ಜಿ ಅಂತಿಮ ದಿನಾಂಕಗಳು ಕಾಲಾನಂತರದಲ್ಲಿ ಬದಲಾಗಬಹುದು.",

                    "ಕೆಲವು ದಾಖಲೆಗಳು ಹಳೆಯ ಮಾಹಿತಿ, ಅಪೂರ್ಣ ವಿವರಗಳು ಅಥವಾ ಇನ್ನೂ ಪರಿಶೀಲಿಸದ ನಿಯಮಗಳನ್ನು ಹೊಂದಿರಬಹುದು.",

                    "ಅರ್ಹತಾ ನಿಯಮದ ಮಾಹಿತಿ ಇಲ್ಲದಿರುವುದನ್ನು ಯಾವುದೇ ನಿರ್ಬಂಧವಿಲ್ಲ ಎಂದು ಅರ್ಥೈಸಬಾರದು.",

                    "ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಪ್ರಸ್ತುತ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳೊಂದಿಗೆ ಪರಿಶೀಲಿಸಬೇಕು.",

                    "ScholarBridge ಮಾಹಿತಿ ಮತ್ತು ಅನ್ವಯಿಸುವ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯನ್ನು ಅನುಸರಿಸಬೇಕು."
                ]
            }
        },


        {
            id: "financial",

            en: {
                title: "Scholarship Approval and Financial Assistance",

                paragraphs: [
                    "ScholarBridge does not award, approve, distribute or guarantee scholarship funds.",

                    "Scholarship approval depends on official eligibility criteria, document verification, available funds, selection procedures and decisions made by the respective authorities.",

                    "ScholarBridge's current educational guidance services are free to use.",

                    "The platform does not collect scholarship processing fees or request payments in exchange for guaranteed approval.",

                    "Students should not make financial commitments solely on the basis of an eligibility recommendation."
                ]
            },

            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ ಮತ್ತು ಹಣಕಾಸಿನ ನೆರವು",

                paragraphs: [
                    "ScholarBridge ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಣವನ್ನು ನೀಡುವುದಿಲ್ಲ, ಅನುಮೋದಿಸುವುದಿಲ್ಲ, ವಿತರಿಸುವುದಿಲ್ಲ ಅಥವಾ ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆಯು ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿಯಮಗಳು, ದಾಖಲೆ ಪರಿಶೀಲನೆ, ಲಭ್ಯವಿರುವ ಹಣ, ಆಯ್ಕೆ ವಿಧಾನಗಳು ಮತ್ತು ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರಗಳ ನಿರ್ಧಾರಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",

                    "ScholarBridge ನ ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಸೇವೆಗಳು ಉಚಿತವಾಗಿವೆ.",

                    "ವೇದಿಕೆಯು ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಕ್ರಿಯಾ ಶುಲ್ಕವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ಖಚಿತ ಅನುಮೋದನೆಗಾಗಿ ಹಣವನ್ನು ಕೇಳುವುದಿಲ್ಲ.",

                    "ಅರ್ಹತಾ ಶಿಫಾರಸಿನ ಆಧಾರದ ಮೇಲೆ ಮಾತ್ರ ವಿದ್ಯಾರ್ಥಿಗಳು ಹಣಕಾಸಿನ ಬದ್ಧತೆಗಳನ್ನು ಮಾಡಬಾರದು."
                ]
            }
        },


        {
            id: "applications",

            en: {
                title: "Application Submission and Deadlines",

                paragraphs: [
                    "ScholarBridge provides information and guidance to help students prepare scholarship applications.",

                    "The platform does not currently submit official scholarship applications on behalf of students.",

                    "Saving a scholarship, comparing schemes, completing a document checklist or generating an eligibility report does not constitute an official application.",

                    "Students must submit applications through authorised scholarship portals or institutions within the applicable deadlines.",

                    "Students are responsible for independently confirming deadlines, application status and required documents."
                ]
            },

            kn: {
                title: "ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ಅಂತಿಮ ದಿನಾಂಕಗಳು",

                paragraphs: [
                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳಿಗೆ ಸಿದ್ಧರಾಗಲು ScholarBridge ಮಾಹಿತಿ ಮತ್ತು ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.",

                    "ಪ್ರಸ್ತುತ ವೇದಿಕೆಯು ವಿದ್ಯಾರ್ಥಿಗಳ ಪರವಾಗಿ ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸುವುದಿಲ್ಲ.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಉಳಿಸುವುದು, ಯೋಜನೆಗಳನ್ನು ಹೋಲಿಸುವುದು, ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸುವುದು ಅಥವಾ ಅರ್ಹತಾ ವರದಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು ಅಧಿಕೃತ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯಲ್ಲ.",

                    "ವಿದ್ಯಾರ್ಥಿಗಳು ಅನ್ವಯಿಸುವ ಅಂತಿಮ ದಿನಾಂಕದೊಳಗೆ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಅಥವಾ ಸಂಸ್ಥೆಗಳ ಮೂಲಕ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸಬೇಕು.",

                    "ಅಂತಿಮ ದಿನಾಂಕಗಳು, ಅರ್ಜಿ ಸ್ಥಿತಿ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ದೃಢೀಕರಿಸುವುದು ವಿದ್ಯಾರ್ಥಿಗಳ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ."
                ]
            }
        },


        {
            id: "external",

            en: {
                title: "External Websites and Resources",

                paragraphs: [
                    "ScholarBridge may provide links to official scholarship portals, educational institutions and other external resources.",

                    "External websites operate independently and may have their own terms, privacy policies and application procedures.",

                    "Providing an external link does not imply endorsement, partnership or control over that website.",

                    "External links may change or become unavailable. Students should confirm the authenticity of a website before entering personal information.",

                    "ScholarBridge cannot control the content, availability or decisions of independent external services."
                ]
            },

            kn: {
                title: "ಬಾಹ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು",

                paragraphs: [
                    "ScholarBridge ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್‌ಗಳು, ಶೈಕ್ಷಣಿಕ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಇತರ ಬಾಹ್ಯ ಸಂಪನ್ಮೂಲಗಳಿಗೆ ಲಿಂಕ್‌ಗಳನ್ನು ಒದಗಿಸಬಹುದು.",

                    "ಬಾಹ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಸ್ವತಂತ್ರವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ ಮತ್ತು ತಮ್ಮದೇ ಆದ ನಿಯಮಗಳು, ಗೌಪ್ಯತಾ ನೀತಿಗಳು ಹಾಗೂ ಅರ್ಜಿ ವಿಧಾನಗಳನ್ನು ಹೊಂದಿರಬಹುದು.",

                    "ಬಾಹ್ಯ ಲಿಂಕ್ ಒದಗಿಸುವುದರಿಂದ ಅನುಮೋದನೆ, ಪಾಲುದಾರಿಕೆ ಅಥವಾ ಆ ವೆಬ್‌ಸೈಟ್ ಮೇಲಿನ ನಿಯಂತ್ರಣವನ್ನು ಸೂಚಿಸುವುದಿಲ್ಲ.",

                    "ಬಾಹ್ಯ ಲಿಂಕ್‌ಗಳು ಬದಲಾಗಬಹುದು ಅಥವಾ ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು. ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ನಮೂದಿಸುವ ಮೊದಲು ವೆಬ್‌ಸೈಟ್‌ನ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ದೃಢೀಕರಿಸಿ.",

                    "ಸ್ವತಂತ್ರ ಬಾಹ್ಯ ಸೇವೆಗಳ ವಿಷಯ, ಲಭ್ಯತೆ ಅಥವಾ ನಿರ್ಧಾರಗಳನ್ನು ScholarBridge ನಿಯಂತ್ರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ."
                ]
            }
        },


        {
            id: "privacy",

            en: {
                title: "Privacy and Personal Information",

                paragraphs: [
                    "ScholarBridge's information handling practices are described in the separate Privacy Policy.",

                    "The current eligibility checker is designed to perform scholarship matching within the user's browser.",

                    "Saved scholarships, document progress, comparisons and website preferences may be stored locally in the browser.",

                    "Contact form submissions may be processed by an external submission service when configured.",

                    "Students should never submit passwords, OTPs, Aadhaar numbers, bank account details or confidential documents through the ScholarBridge contact form."
                ]
            },

            kn: {
                title: "ಗೌಪ್ಯತೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ",

                paragraphs: [
                    "ScholarBridge ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸುವ ವಿಧಾನವನ್ನು ಪ್ರತ್ಯೇಕ ಗೌಪ್ಯತಾ ನೀತಿಯಲ್ಲಿ ವಿವರಿಸಲಾಗಿದೆ.",

                    "ಪ್ರಸ್ತುತ ಅರ್ಹತಾ ಪರಿಶೀಲಕವು ಬಳಕೆದಾರರ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹೊಂದಾಣಿಕೆಯನ್ನು ನಿರ್ವಹಿಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",

                    "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ದಾಖಲೆಗಳ ಪ್ರಗತಿ, ಹೋಲಿಕೆಗಳು ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಆದ್ಯತೆಗಳನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಬಹುದು.",

                    "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಅನ್ನು ಸಂರಚಿಸಿದಾಗ ಸಲ್ಲಿಸಿದ ಮಾಹಿತಿಯನ್ನು ಬಾಹ್ಯ ಸೇವೆಯ ಮೂಲಕ ಸಂಸ್ಕರಿಸಬಹುದು.",

                    "ScholarBridge ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಮೂಲಕ ಪಾಸ್‌ವರ್ಡ್, OTP, ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬಾರದು."
                ]
            }
        },


        {
            id: "fraud",

            en: {
                title: "Scholarship Fraud and Misrepresentation",

                paragraphs: [
                    "Students should be cautious of individuals or websites promising guaranteed scholarship approval in exchange for money.",

                    "ScholarBridge does not authorise individuals to collect scholarship approval fees on its behalf.",

                    "Do not trust unofficial messages requesting passwords, OTPs or confidential banking information.",

                    "Verify scholarship communications through official government portals or your educational institution.",

                    "Suspected fraudulent activities should be reported to the appropriate authorities."
                ]
            },

            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ ವಂಚನೆ ಮತ್ತು ತಪ್ಪು ಪ್ರತಿನಿಧಿತ್ವ",

                paragraphs: [
                    "ಹಣಕ್ಕೆ ಬದಲಾಗಿ ಖಚಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ ನೀಡುವುದಾಗಿ ಹೇಳುವ ವ್ಯಕ್ತಿಗಳು ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಬಗ್ಗೆ ವಿದ್ಯಾರ್ಥಿಗಳು ಎಚ್ಚರಿಕೆಯಿಂದಿರಬೇಕು.",

                    "ScholarBridge ತನ್ನ ಪರವಾಗಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನಾ ಶುಲ್ಕವನ್ನು ಸಂಗ್ರಹಿಸಲು ವ್ಯಕ್ತಿಗಳಿಗೆ ಅಧಿಕಾರ ನೀಡುವುದಿಲ್ಲ.",

                    "ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಗೌಪ್ಯ ಬ್ಯಾಂಕಿಂಗ್ ಮಾಹಿತಿ ಕೇಳುವ ಅನಧಿಕೃತ ಸಂದೇಶಗಳನ್ನು ನಂಬಬೇಡಿ.",

                    "ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಥವಾ ನಿಮ್ಮ ಶೈಕ್ಷಣಿಕ ಸಂಸ್ಥೆಯ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಂದೇಶಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

                    "ಶಂಕಿತ ವಂಚನೆಯ ಚಟುವಟಿಕೆಗಳನ್ನು ಸೂಕ್ತ ಪ್ರಾಧಿಕಾರಗಳಿಗೆ ವರದಿ ಮಾಡಬೇಕು."
                ]
            }
        },


        {
            id: "technical",

            en: {
                title: "Technical Limitations and Availability",

                paragraphs: [
                    "ScholarBridge depends on browser compatibility, internet connectivity, hosting availability and supporting website services.",

                    "Technical errors, maintenance activities or service interruptions may temporarily affect website functionality.",

                    "Browser storage may be cleared by users, browser settings or device maintenance, resulting in the loss of locally saved information.",

                    "Students should maintain independent records of important scholarship information and application deadlines.",

                    "Uninterrupted website availability and permanent storage of locally saved information are not guaranteed."
                ]
            },

            kn: {
                title: "ತಾಂತ್ರಿಕ ಮಿತಿಗಳು ಮತ್ತು ಲಭ್ಯತೆ",

                paragraphs: [
                    "ScholarBridge ಬ್ರೌಸರ್ ಹೊಂದಾಣಿಕೆ, ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ, ಹೋಸ್ಟಿಂಗ್ ಲಭ್ಯತೆ ಮತ್ತು ಬೆಂಬಲಿಸುವ ವೆಬ್‌ಸೈಟ್ ಸೇವೆಗಳನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",

                    "ತಾಂತ್ರಿಕ ದೋಷಗಳು, ನಿರ್ವಹಣಾ ಕಾರ್ಯಗಳು ಅಥವಾ ಸೇವಾ ಅಡಚಣೆಗಳು ವೆಬ್‌ಸೈಟ್ ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಮೇಲೆ ತಾತ್ಕಾಲಿಕ ಪರಿಣಾಮ ಬೀರಬಹುದು.",

                    "ಬಳಕೆದಾರರು, ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು ಅಥವಾ ಸಾಧನ ನಿರ್ವಹಣೆಯಿಂದ ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಅಳಿಸಬಹುದು. ಇದರಿಂದ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಸಿದ ಮಾಹಿತಿ ಕಳೆದುಹೋಗಬಹುದು.",

                    "ವಿದ್ಯಾರ್ಥಿಗಳು ಪ್ರಮುಖ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿ ಅಂತಿಮ ದಿನಾಂಕಗಳ ಸ್ವತಂತ್ರ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಬೇಕು.",

                    "ನಿರಂತರ ವೆಬ್‌ಸೈಟ್ ಲಭ್ಯತೆ ಮತ್ತು ಸ್ಥಳೀಯ ಮಾಹಿತಿಯ ಶಾಶ್ವತ ಸಂಗ್ರಹಣೆಯನ್ನು ಖಾತರಿಪಡಿಸಲಾಗುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "liability",

            en: {
                title: "Limitation of Liability",

                paragraphs: [
                    "ScholarBridge provides general educational guidance rather than official scholarship decisions or financial guarantees.",

                    "To the extent permitted by applicable law, the project operator is not responsible for decisions made independently by scholarship authorities or losses arising solely from incorrect information supplied by users.",

                    "Students should independently verify important information before making educational or financial decisions.",

                    "Nothing in this Disclaimer excludes legal rights or liabilities that cannot lawfully be excluded."
                ]
            },

            kn: {
                title: "ಹೊಣೆಗಾರಿಕೆಯ ಮಿತಿ",

                paragraphs: [
                    "ScholarBridge ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿರ್ಧಾರಗಳು ಅಥವಾ ಹಣಕಾಸಿನ ಖಾತರಿಗಳ ಬದಲಿಗೆ ಸಾಮಾನ್ಯ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.",

                    "ಕಾನೂನು ಅನುಮತಿಸುವ ಮಟ್ಟಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಾಧಿಕಾರಗಳ ಸ್ವತಂತ್ರ ನಿರ್ಧಾರಗಳಿಗೆ ಅಥವಾ ಬಳಕೆದಾರರು ನೀಡಿದ ತಪ್ಪು ಮಾಹಿತಿಯಿಂದ ಮಾತ್ರ ಉಂಟಾಗುವ ನಷ್ಟಗಳಿಗೆ ಯೋಜನಾ ನಿರ್ವಾಹಕರು ಜವಾಬ್ದಾರರಾಗಿರುವುದಿಲ್ಲ.",

                    "ಶೈಕ್ಷಣಿಕ ಅಥವಾ ಹಣಕಾಸಿನ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ವಿದ್ಯಾರ್ಥಿಗಳು ಪ್ರಮುಖ ಮಾಹಿತಿಯನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಬೇಕು.",

                    "ಕಾನೂನುಬದ್ಧವಾಗಿ ಹೊರಗಿಡಲಾಗದ ಹಕ್ಕುಗಳು ಅಥವಾ ಹೊಣೆಗಾರಿಕೆಗಳನ್ನು ಈ ಹಕ್ಕು ನಿರಾಕರಣೆ ಹೊರಗಿಡುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "corrections",

            en: {
                title: "Corrections and Contact Information",

                paragraphs: [
                    "ScholarBridge encourages students to report incorrect scholarship information, outdated requirements, broken links and technical problems.",

                    "Users may contact the project team through the Contact Us page.",

                    "Please provide the scholarship name, a description of the issue and an official reference link when available.",

                    "Do not include confidential personal information in error reports.",

                    "This Disclaimer may be updated as the platform develops. It should be read together with the Terms of Use and Privacy Policy."
                ]
            },

            kn: {
                title: "ತಿದ್ದುಪಡಿಗಳು ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿ",

                paragraphs: [
                    "ತಪ್ಪಾದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ, ಹಳೆಯ ನಿಯಮಗಳು, ಕಾರ್ಯನಿರ್ವಹಿಸದ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಲು ScholarBridge ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಪ್ರೋತ್ಸಾಹಿಸುತ್ತದೆ.",

                    "ಬಳಕೆದಾರರು ಸಂಪರ್ಕ ಪುಟದ ಮೂಲಕ ಯೋಜನಾ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಬಹುದು.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರು, ಸಮಸ್ಯೆಯ ವಿವರಣೆ ಮತ್ತು ಲಭ್ಯವಿದ್ದರೆ ಅಧಿಕೃತ ಉಲ್ಲೇಖ ಲಿಂಕ್ ಅನ್ನು ಒದಗಿಸಿ.",

                    "ದೋಷ ವರದಿಗಳಲ್ಲಿ ಗೌಪ್ಯ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸೇರಿಸಬೇಡಿ.",

                    "ವೇದಿಕೆಯ ಅಭಿವೃದ್ಧಿಯೊಂದಿಗೆ ಈ ಹಕ್ಕು ನಿರಾಕರಣೆಯನ್ನು ನವೀಕರಿಸಬಹುದು. ಇದನ್ನು ಬಳಕೆಯ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಯೊಂದಿಗೆ ಓದಬೇಕು."
                ]
            }
        }

    ];


    /* ======================================
       2. KANNADA INTERFACE TRANSLATIONS
       ====================================== */

    const kannada = {
        reportError:
    "ವಿದ್ಯಾರ್ಥಿವೇತನ ದೋಷವನ್ನು ವರದಿ ಮಾಡಿ",

        tag:
            "ಪಾರದರ್ಶಕತೆ, ವಿಶ್ವಾಸ ಮತ್ತು ಜಾಗೃತಿ",

        title:
            "ಹಕ್ಕು ನಿರಾಕರಣೆ",

        subtitle:
            "ScholarBridge ನ ಉದ್ದೇಶ, ವ್ಯಾಪ್ತಿ ಮತ್ತು ಮಿತಿಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",

        updated:
            "ಕೊನೆಯ ನವೀಕರಣ:",

        print:
            "ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",

        noticeTitle:
            "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಪ್ರಮುಖ ಸೂಚನೆ",

        noticeText:
            "ScholarBridge ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ವೇದಿಕೆಯಾಗಿದ್ದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಲ್ಲ. ವಿದ್ಯಾರ್ಥಿವೇತನ ಶಿಫಾರಸುಗಳು ಪ್ರಾಥಮಿಕವಾಗಿದ್ದು ಅರ್ಹತೆ, ಆಯ್ಕೆ, ಅನುಮೋದನೆ ಅಥವಾ ಹಣಕಾಸಿನ ನೆರವನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

        independentTitle:
            "ಸ್ವತಂತ್ರ ವೇದಿಕೆ",

        independentText:
            "ScholarBridge ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಾಧಿಕಾರಗಳಿಂದ ಸ್ವತಂತ್ರವಾಗಿ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.",

        verifyTitle:
            "ಅಧಿಕೃತ ಮೂಲಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",

        verifyText:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳು, ಅಂತಿಮ ದಿನಾಂಕಗಳು ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ದೃಢೀಕರಿಸಿ.",

        safeTitle:
            "ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿರಿ",

        safeText:
            "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಿ ಮತ್ತು ವಂಚನೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಕೊಡುಗೆಗಳು ಹಾಗೂ ಹಣದ ವಿನಂತಿಗಳನ್ನು ತಪ್ಪಿಸಿ.",

        summaryTitle:
            "ಹಕ್ಕು ನಿರಾಕರಣೆ – ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶ",

        summary1:
            "ScholarBridge ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಲ್ಲ.",

        summary2:
            "ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕವಾಗಿವೆ.",

        summary3:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆಗೆ ಖಾತರಿ ಇಲ್ಲ.",

        summary4:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಬದಲಾಗಬಹುದು.",

        summary5:
            "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",

        summary6:
            "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಮೂಲಕ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",

        contents:
            "ವಿಷಯಗಳ ಪಟ್ಟಿ",

        fraudTitle:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ವಂಚನೆ ಜಾಗೃತಿ",

        fraudIntro:
            "ಕರೆಗಳು, ಸಂದೇಶಗಳು, ಇಮೇಲ್ ಅಥವಾ ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮಗಳ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಕೊಡುಗೆಗಳನ್ನು ಸ್ವೀಕರಿಸುವಾಗ ಎಚ್ಚರಿಕೆಯಿಂದಿರಿ.",

        warningTitle:
            "ಎಚ್ಚರಿಕೆಯ ಚಿಹ್ನೆಗಳು",

        warning1:
            "ಖಚಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ.",

        warning2:
            "ಅನಧಿಕೃತ ಪ್ರಕ್ರಿಯಾ ಶುಲ್ಕದ ವಿನಂತಿಗಳು.",

        warning3:
            "OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳ ವಿನಂತಿಗಳು.",

        warning4:
            "ಅನುಮಾನಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಸಂದೇಶಗಳು.",

        warning5:
            "ತಕ್ಷಣ ಹಣ ಪಾವತಿಸಲು ಒತ್ತಡ.",

        protectTitle:
            "ನಿಮ್ಮನ್ನು ಹೇಗೆ ರಕ್ಷಿಸಿಕೊಳ್ಳುವುದು",

        protect1:
            "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

        protect2:
            "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಧಿಸೂಚನೆಗಳನ್ನು ಓದಿ.",

        protect3:
            "OTP ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",

        protect4:
            "ಅನುಮಾನವಿದ್ದರೆ ನಿಮ್ಮ ಸಂಸ್ಥೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",

        protect5:
            "ಶಂಕಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಿ.",

        cyberTitle:
            "ಸೈಬರ್ ವಂಚನೆಯನ್ನು ವರದಿ ಮಾಡಿ",

        cyberText:
            "ಶಂಕಿತ ಆನ್‌ಲೈನ್ ವಂಚನೆಯನ್ನು ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್ ಮೂಲಕ ವರದಿ ಮಾಡಬಹುದು. ಭಾರತದಲ್ಲಿ ಹಣಕಾಸಿನ ಸೈಬರ್ ವಂಚನೆಗಾಗಿ 1930 ಸಹಾಯವಾಣಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",

        cyberLink:
            "ಸೈಬರ್ ಅಪರಾಧ ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",

        resourcesTitle:
            "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಂಪನ್ಮೂಲಗಳು",

        resourcesText:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿ ವಿಧಾನಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಕೆಳಗಿನ ಸರ್ಕಾರಿ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಬಳಸಿ.",

        nspTitle:
            "ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",

        nspText:
            "ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಮತ್ತು ಅರ್ಜಿಗಳು.",

        sspTitle:
            "ಕರ್ನಾಟಕ SSP",

        sspText:
            "ಮೆಟ್ರಿಕ್ ನಂತರದ ಯೋಜನೆಗಳಿಗಾಗಿ ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್.",

        aicteText:
            "ತಾಂತ್ರಿಕ ಶಿಕ್ಷಣ ಮಾಹಿತಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳ ಉಲ್ಲೇಖಗಳು.",

        karnatakaTitle:
            "ಕರ್ನಾಟಕ ಸರ್ಕಾರ",

        karnatakaText:
            "ಅಧಿಕೃತ ರಾಜ್ಯ ಸರ್ಕಾರದ ಮಾಹಿತಿ ಮತ್ತು ಇಲಾಖೆಯ ಸಂಪನ್ಮೂಲಗಳು.",

        relatedTitle:
            "ಸಂಬಂಧಿತ ನೀತಿಗಳು ಮತ್ತು ಮಾಹಿತಿ",

        privacy:
            "ಗೌಪ್ಯತಾ ನೀತಿ",

        terms:
            "ಬಳಕೆಯ ನಿಯಮಗಳು",

        faq:
            "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",

        guide:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ",

        ctaTitle:
            "ತಪ್ಪಾದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ಕಂಡುಬಂದಿದೆಯೇ?",

        ctaText:
            "ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ವಿವರಗಳು, ತಪ್ಪಾದ ಅರ್ಹತಾ ನಿಯಮಗಳು ಅಥವಾ ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡುವ ಮೂಲಕ ScholarBridge ಅನ್ನು ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡಿ.",

        contact:
            "ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ",

        explore:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ",

        home:
            "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",

        footer:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    /* ======================================
       3. PRESERVE ORIGINAL ENGLISH TEXT
       ====================================== */

    const translationElements = Array.from(

        document.querySelectorAll(
            "[data-disclaimer-key]"
        )

    );

    const originalEnglish = new WeakMap();

    translationElements.forEach(element => {

        originalEnglish.set(

            element,

            element.textContent.trim().replace(/\s+/g, " ")

        );

        element.setAttribute("data-no-translate", "");

    });


    /* ======================================
       4. LANGUAGE DETECTION
       ====================================== */

    function getLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage
                === "function"
        ) {

            return window.ScholarLanguage.getLanguage()
                === "kn" ? "kn" : "en";

        }

        return document.documentElement.lang === "kn"
            ? "kn" : "en";

    }


    /* ======================================
       5. VALIDATE DISCLAIMER CONTENT
       ====================================== */

    function validateDisclaimers() {

        const ids = new Set();

        disclaimers.forEach(item => {

            if (!item.id || ids.has(item.id)) {

                throw new Error(
                    "Invalid or duplicate disclaimer ID."
                );

            }

            ids.add(item.id);

            ["en", "kn"].forEach(language => {

                const content = item[language];

                if (
                    !content ||
                    !content.title ||
                    !Array.isArray(content.paragraphs) ||
                    content.paragraphs.length === 0
                ) {

                    throw new Error(
                        "Missing disclaimer content: " +
                        item.id
                    );

                }

            });

        });

    }


    /* ======================================
       6. GENERATE DISCLAIMER SECTIONS
       ====================================== */

    let renderedLanguage = "";
    let activeSection = "";
    let ready = false;

    function renderDisclaimers() {

        const language = getLanguage();

        const sectionFragment =
            document.createDocumentFragment();

        const contentsFragment =
            document.createDocumentFragment();

        disclaimers.forEach((item, index) => {

            const content = item[language];

            const section =
                document.createElement("section");

            section.className = "disclaimer-card";

            section.id = "disclaimer-" + item.id;

            const headingWrapper =
                document.createElement("div");

            headingWrapper.className =
                "disclaimer-section-heading";

            const number =
                document.createElement("span");

            number.className = "disclaimer-number";

            number.textContent = index + 1;

            number.setAttribute("aria-hidden", "true");

            const heading =
                document.createElement("h2");

            heading.id = section.id + "-heading";

            heading.textContent = content.title;

            section.setAttribute(
                "aria-labelledby",
                heading.id
            );

            headingWrapper.append(number, heading);

            section.appendChild(headingWrapper);

            content.paragraphs.forEach(text => {

                const paragraph =
                    document.createElement("p");

                paragraph.textContent = text;

                section.appendChild(paragraph);

            });

            const link =
                document.createElement("a");

            link.className =
                "disclaimer-contents-link";

            link.href = "#" + section.id;

            link.textContent =
                (index + 1) + ". " + content.title;

            contentsFragment.appendChild(link);

            sectionFragment.appendChild(section);

        });

        sectionsContainer.replaceChildren(
            sectionFragment
        );

        contentsContainer.replaceChildren(
            contentsFragment
        );

        renderedLanguage = language;

        setActiveSection(activeSection);

        updateActiveSection();

    }


    /* ======================================
       7. ACTIVE CONTENTS LINK
       ====================================== */

    function setActiveSection(id) {

        activeSection = id;

        contentsContainer.querySelectorAll(

            ".disclaimer-contents-link"

        ).forEach(link => {

            const active =
                link.hash === "#" + id;

            link.classList.toggle("active", active);

            if (active) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }


    function updateActiveSection() {

        const sections =
            sectionsContainer.querySelectorAll("section");

        let current = "";

        const header =
            document.querySelector(".explorer-nav");

        const offset = header

            ? Math.max(
                130,
                header.getBoundingClientRect().height + 30
            )

            : 130;

        sections.forEach(section => {

            if (
                section.getBoundingClientRect().top
                    <= offset
            ) {

                current = section.id;

            }

        });

        if (current !== activeSection) {

            setActiveSection(current);

        }

    }


    let scrollScheduled = false;

    function scheduleScrollUpdate() {

        if (scrollScheduled) {
            return;
        }

        scrollScheduled = true;

        requestAnimationFrame(() => {

            updateActiveSection();

            scrollScheduled = false;

        });

    }


    /* ======================================
       8. UPDATE DATE
       ====================================== */

    function renderDate() {

        const locale = getLanguage() === "kn"
            ? "kn-IN"
            : "en-IN";

        const date = new Date(

            LAST_UPDATED + "T00:00:00Z"

        );

        const dateElement = get("disclaimerDate");

        dateElement.dateTime = LAST_UPDATED;

        dateElement.textContent =

            new Intl.DateTimeFormat(locale, {

                day: "numeric",

                month: "long",

                year: "numeric",

                timeZone: "UTC"

            }).format(date);

    }


    /* ======================================
       9. APPLY TRANSLATIONS
       ====================================== */

    function applyTranslations() {

        const language = getLanguage();

        translationElements.forEach(element => {

            const key =
                element.dataset.disclaimerKey;

            const text = language === "kn"

                ? kannada[key] ||
                  originalEnglish.get(element)

                : originalEnglish.get(element);

            if (element.textContent !== text) {

                element.textContent = text;

            }

        });

        document.title = language === "kn"

            ? "ಹಕ್ಕು ನಿರಾಕರಣೆ | ScholarBridge"

            : "Disclaimer | ScholarBridge";

        const contentsNav =
            contentsContainer.closest("nav");

        if (contentsNav) {

            contentsNav.setAttribute(

                "aria-label",

                language === "kn"

                    ? "ಹಕ್ಕು ನಿರಾಕರಣೆಯ ವಿಷಯಗಳು"

                    : "Disclaimer contents"

            );

        }

        const errorMessage = get("disclaimerError");

        errorMessage.textContent = language === "kn"

            ? "ಹಕ್ಕು ನಿರಾಕರಣೆಯನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ."

            : "Unable to load the Disclaimer. Please refresh the page.";

        if (renderedLanguage !== language) {

            renderDisclaimers();

        }

        renderDate();

    }


    /* ======================================
       10. PRINT AND SAVE AS PDF
       ====================================== */

    function printDisclaimer() {

        if (!ready) {
            return;
        }

        window.print();

    }


    /* ======================================
       11. INITIALIZATION
       ====================================== */

    function initialize() {

        try {

            validateDisclaimers();

            get("year").textContent =
                new Date().getFullYear();

            applyTranslations();

            ready = true;

            get("printDisclaimer").disabled = false;

            get("printDisclaimer").addEventListener(

                "click",

                printDisclaimer

            );

            document.addEventListener(

                "scholarbridge:language-changed",

                applyTranslations

            );

            const languageObserver =
                new MutationObserver(() => {

                    if (
                        renderedLanguage !== getLanguage()
                    ) {

                        applyTranslations();

                    }

                });

            languageObserver.observe(

                document.documentElement,

                {
                    attributes: true,
                    attributeFilter: ["lang"]
                }

            );

            window.addEventListener(

                "scroll",

                scheduleScrollUpdate,

                { passive: true }

            );

            window.addEventListener(

                "resize",

                scheduleScrollUpdate

            );

            contentsContainer.addEventListener(

                "click",

                event => {

                    const link = event.target.closest(

                        ".disclaimer-contents-link"

                    );

                    if (link) {

                        setActiveSection(

                            link.hash.slice(1)

                        );

                    }

                }

            );

            const hash = window.location.hash.slice(1);

            if (hash && get(hash)) {

                requestAnimationFrame(() => {

                    get(hash).scrollIntoView();

                });

            }

            console.log(

                "ScholarBridge Disclaimer loaded successfully!"

            );

            console.log(

                "Disclaimer sections:",

                disclaimers.length

            );

            console.log(

                "Supported languages: English and Kannada"

            );

            const missingTranslations =
                translationElements.filter(element =>

                    !kannada[element.dataset.disclaimerKey]

                );

            console.log(

                "Missing interface translations:",

                missingTranslations.length

            );

        } catch (error) {

            ready = false;

            get("printDisclaimer").disabled = true;

            get("disclaimerError").hidden = false;

            console.error(

                "Disclaimer initialization error:",

                error

            );

        }

    }


    /* ======================================
       12. PUBLIC API
       ====================================== */

    window.ScholarDisclaimer = {

        getSectionCount: () =>
            ready ? disclaimers.length : 0,

        getLanguage: getLanguage,

        getLastUpdated: () => LAST_UPDATED,

        getActiveSection: () => activeSection,

        printDisclaimer: printDisclaimer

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
