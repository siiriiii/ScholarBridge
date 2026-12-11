
/* ==========================================
   SCHOLARBRIDGE - TERMS OF USE ENGINE
   ========================================== */

(function () {

    "use strict";

    const LAST_UPDATED = "2026-12-11";

    const get = id => document.getElementById(id);

    const sectionsContainer = get("termsSections");
    const contentsContainer = get("termsContents");

    if (!sectionsContainer || !contentsContainer) {
        return;
    }


    /* ======================================
       1. TERMS OF USE CONTENT
       ====================================== */

    const terms = [

        {
            id: "acceptance",

            en: {
                title: "Acceptance of Terms",

                paragraphs: [
                    "These Terms of Use explain the conditions for using ScholarBridge and its educational guidance services.",

                    "Please read these terms together with our Privacy Policy. If you do not agree with these terms, you may choose not to use the platform.",

                    "Students under 18 should use the platform with appropriate parental or guardian guidance. Any legally required parental consent must be obtained.",

                    "Nothing in these terms removes rights or protections provided by applicable law."
                ]
            },

            kn: {
                title: "ನಿಯಮಗಳ ಅಂಗೀಕಾರ",

                paragraphs: [
                    "ಈ ನಿಯಮಗಳು ScholarBridge ಮತ್ತು ಅದರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಸೇವೆಗಳ ಬಳಕೆಯ ಷರತ್ತುಗಳನ್ನು ವಿವರಿಸುತ್ತವೆ.",

                    "ಈ ನಿಯಮಗಳನ್ನು ನಮ್ಮ ಗೌಪ್ಯತಾ ನೀತಿಯೊಂದಿಗೆ ಓದಿ. ನಿಯಮಗಳನ್ನು ಒಪ್ಪದಿದ್ದರೆ ವೇದಿಕೆಯನ್ನು ಬಳಸದಿರಲು ಆಯ್ಕೆ ಮಾಡಬಹುದು.",

                    "18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ವಿದ್ಯಾರ್ಥಿಗಳು ಪೋಷಕರು ಅಥವಾ ಪಾಲಕರ ಸೂಕ್ತ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ವೇದಿಕೆಯನ್ನು ಬಳಸಬೇಕು. ಕಾನೂನಿನ ಪ್ರಕಾರ ಅಗತ್ಯವಿರುವ ಪೋಷಕರ ಒಪ್ಪಿಗೆಯನ್ನು ಪಡೆಯಬೇಕು.",

                    "ಈ ನಿಯಮಗಳು ಅನ್ವಯಿಸುವ ಕಾನೂನಿನ ಹಕ್ಕುಗಳು ಅಥವಾ ರಕ್ಷಣೆಯನ್ನು ತೆಗೆದುಹಾಕುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "purpose",

            en: {
                title: "Purpose of ScholarBridge",

                paragraphs: [
                    "ScholarBridge is an independent educational initiative designed to help students discover scholarship opportunities and understand preliminary eligibility requirements.",

                    "The platform focuses on improving access to scholarship information for students in Karnataka and across India.",

                    "Our services include scholarship discovery, eligibility checking, comparison, saved scholarships, document checklists and application guidance.",

                    "ScholarBridge is not an official government portal, scholarship provider or scholarship approval authority."
                ]
            },

            kn: {
                title: "ScholarBridge ನ ಉದ್ದೇಶ",

                paragraphs: [
                    "ScholarBridge ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಮತ್ತು ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುವ ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಉಪಕ್ರಮವಾಗಿದೆ.",

                    "ಕರ್ನಾಟಕ ಮತ್ತು ಭಾರತದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯ ಪ್ರವೇಶವನ್ನು ಸುಧಾರಿಸುವುದು ಈ ವೇದಿಕೆಯ ಗುರಿಯಾಗಿದೆ.",

                    "ನಮ್ಮ ಸೇವೆಗಳಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ, ಅರ್ಹತಾ ಪರಿಶೀಲನೆ, ಹೋಲಿಕೆ, ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ ಸೇರಿವೆ.",

                    "ScholarBridge ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನಾ ಪ್ರಾಧಿಕಾರವಲ್ಲ."
                ]
            }
        },


        {
            id: "eligibility",

            en: {
                title: "Scholarship Eligibility Results",

                paragraphs: [
                    "The eligibility checker compares information entered by students with scholarship requirements available in the ScholarBridge database.",

                    "Results are preliminary recommendations and depend on the completeness and accuracy of the available information.",

                    "A potential match does not guarantee eligibility, application acceptance, selection or receipt of scholarship funds.",

                    "A result indicating that requirements are not matched is not an official scholarship rejection.",

                    "Scholarships marked as requiring verification may contain incomplete or outdated information. Always confirm current requirements through official sources."
                ]
            },

            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು",

                paragraphs: [
                    "ಅರ್ಹತಾ ಪರಿಶೀಲಕವು ವಿದ್ಯಾರ್ಥಿಗಳು ನಮೂದಿಸಿದ ಮಾಹಿತಿಯನ್ನು ScholarBridge ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳೊಂದಿಗೆ ಹೋಲಿಸುತ್ತದೆ.",

                    "ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕ ಶಿಫಾರಸುಗಳಾಗಿದ್ದು ಲಭ್ಯವಿರುವ ಮಾಹಿತಿಯ ಪೂರ್ಣತೆ ಮತ್ತು ನಿಖರತೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತವೆ.",

                    "ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆಯು ಅರ್ಹತೆ, ಅರ್ಜಿ ಸ್ವೀಕಾರ, ಆಯ್ಕೆ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಣವನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

                    "ಹೊಂದಾಣಿಕೆಯಾಗದ ಫಲಿತಾಂಶವು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿರಾಕರಣೆಯಲ್ಲ.",

                    "ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಅಪೂರ್ಣ ಅಥವಾ ಹಳೆಯ ಮಾಹಿತಿಯನ್ನು ಹೊಂದಿರಬಹುದು. ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ನಿಯಮಗಳನ್ನು ದೃಢೀಕರಿಸಿ."
                ]
            }
        },


        {
            id: "free-services",

            en: {
                title: "Free Services and Payments",

                paragraphs: [
                    "ScholarBridge's current educational guidance services are free to use.",

                    "The platform does not charge registration fees, eligibility checking fees or scholarship processing fees.",

                    "ScholarBridge does not collect or distribute scholarship funds and does not guarantee financial assistance.",

                    "External services may have their own charges or conditions. Verify such charges directly with the relevant authority.",

                    "Do not pay anyone claiming to guarantee scholarship approval on behalf of ScholarBridge."
                ]
            },

            kn: {
                title: "ಉಚಿತ ಸೇವೆಗಳು ಮತ್ತು ಪಾವತಿಗಳು",

                paragraphs: [
                    "ScholarBridge ನ ಪ್ರಸ್ತುತ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಸೇವೆಗಳು ಉಚಿತವಾಗಿವೆ.",

                    "ವೇದಿಕೆಯು ನೋಂದಣಿ ಶುಲ್ಕ, ಅರ್ಹತಾ ಪರಿಶೀಲನಾ ಶುಲ್ಕ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಕ್ರಿಯಾ ಶುಲ್ಕವನ್ನು ಪಡೆಯುವುದಿಲ್ಲ.",

                    "ScholarBridge ವಿದ್ಯಾರ್ಥಿವೇತನ ಹಣವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ವಿತರಿಸುವುದಿಲ್ಲ ಮತ್ತು ಹಣಕಾಸಿನ ಸಹಾಯವನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

                    "ಬಾಹ್ಯ ಸೇವೆಗಳು ತಮ್ಮದೇ ಆದ ಶುಲ್ಕ ಅಥವಾ ಷರತ್ತುಗಳನ್ನು ಹೊಂದಿರಬಹುದು. ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರದಿಂದ ಅವುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

                    "ScholarBridge ಪರವಾಗಿ ಖಚಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ ನೀಡುವುದಾಗಿ ಹೇಳುವವರಿಗೆ ಹಣ ನೀಡಬೇಡಿ."
                ]
            }
        },


        {
            id: "responsibilities",

            en: {
                title: "User Responsibilities",

                paragraphs: [
                    "Users should provide accurate information when using the eligibility checker.",

                    "Students are responsible for verifying scholarship requirements, application deadlines and required documents.",

                    "Users should protect their personal information, downloaded reports and confidential documents.",

                    "Students should report incorrect or outdated scholarship information through the Contact Us page.",

                    "Important educational and financial decisions should not be based solely on ScholarBridge recommendations."
                ]
            },

            kn: {
                title: "ಬಳಕೆದಾರರ ಜವಾಬ್ದಾರಿಗಳು",

                paragraphs: [
                    "ಅರ್ಹತಾ ಪರಿಶೀಲಕವನ್ನು ಬಳಸುವಾಗ ಬಳಕೆದಾರರು ನಿಖರವಾದ ಮಾಹಿತಿಯನ್ನು ನೀಡಬೇಕು.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳು, ಅರ್ಜಿ ಅಂತಿಮ ದಿನಾಂಕಗಳು ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸುವುದು ವಿದ್ಯಾರ್ಥಿಗಳ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ.",

                    "ಬಳಕೆದಾರರು ತಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ, ಡೌನ್‌ಲೋಡ್ ಮಾಡಿದ ವರದಿಗಳು ಮತ್ತು ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ರಕ್ಷಿಸಬೇಕು.",

                    "ತಪ್ಪಾದ ಅಥವಾ ಹಳೆಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯನ್ನು ಸಂಪರ್ಕ ಪುಟದ ಮೂಲಕ ವರದಿ ಮಾಡಬೇಕು.",

                    "ಪ್ರಮುಖ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಹಣಕಾಸಿನ ನಿರ್ಧಾರಗಳಿಗೆ ScholarBridge ಶಿಫಾರಸುಗಳನ್ನು ಮಾತ್ರ ಅವಲಂಬಿಸಬಾರದು."
                ]
            }
        },


        {
            id: "acceptable-use",

            en: {
                title: "Acceptable Use",

                paragraphs: [
                    "ScholarBridge must be used for legitimate educational and informational purposes.",

                    "Users must not intentionally interfere with website security or availability, attempt unauthorised access or introduce malicious software.",

                    "Users must not impersonate government authorities or ScholarBridge representatives, promote scholarship fraud or submit abusive and fraudulent enquiries.",

                    "ScholarBridge results must not be misrepresented as official scholarship approval.",

                    "Users must not collect or misuse another person's personal information."
                ]
            },

            kn: {
                title: "ಸ್ವೀಕಾರಾರ್ಹ ಬಳಕೆ",

                paragraphs: [
                    "ScholarBridge ಅನ್ನು ನ್ಯಾಯಸಮ್ಮತ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಮಾಹಿತಿ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಬಳಸಬೇಕು.",

                    "ಬಳಕೆದಾರರು ವೆಬ್‌ಸೈಟ್ ಭದ್ರತೆಗೆ ಅಡ್ಡಿಪಡಿಸಬಾರದು, ಅನಧಿಕೃತ ಪ್ರವೇಶವನ್ನು ಪ್ರಯತ್ನಿಸಬಾರದು ಅಥವಾ ಹಾನಿಕಾರಕ ಸಾಫ್ಟ್‌ವೇರ್ ಸೇರಿಸಬಾರದು.",

                    "ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ಅಥವಾ ScholarBridge ಪ್ರತಿನಿಧಿಗಳಂತೆ ನಟಿಸಬಾರದು, ವಿದ್ಯಾರ್ಥಿವೇತನ ವಂಚನೆಯನ್ನು ಉತ್ತೇಜಿಸಬಾರದು ಅಥವಾ ನಿಂದನಾತ್ಮಕ ಮತ್ತು ವಂಚನೆಯ ವಿಚಾರಣೆಗಳನ್ನು ಸಲ್ಲಿಸಬಾರದು.",

                    "ScholarBridge ಫಲಿತಾಂಶಗಳನ್ನು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ ಎಂದು ತಪ್ಪಾಗಿ ಪ್ರತಿನಿಧಿಸಬಾರದು.",

                    "ಇತರರ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಬಾರದು ಅಥವಾ ದುರುಪಯೋಗಪಡಿಸಿಕೊಳ್ಳಬಾರದು."
                ]
            }
        },


        {
            id: "accuracy",

            en: {
                title: "Accuracy of Information",

                paragraphs: [
                    "ScholarBridge aims to provide useful scholarship information based on available resources and official scheme references.",

                    "Scholarship eligibility requirements, benefit amounts, deadlines and application procedures may change.",

                    "Some database records may contain historical information or require additional verification.",

                    "ScholarBridge does not guarantee that every scholarship is included or that all records are complete and current.",

                    "If ScholarBridge information differs from an applicable official scholarship notification, follow the official notification."
                ]
            },

            kn: {
                title: "ಮಾಹಿತಿಯ ನಿಖರತೆ",

                paragraphs: [
                    "ಲಭ್ಯವಿರುವ ಸಂಪನ್ಮೂಲಗಳು ಮತ್ತು ಅಧಿಕೃತ ಯೋಜನೆಯ ಉಲ್ಲೇಖಗಳ ಆಧಾರದ ಮೇಲೆ ಉಪಯುಕ್ತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸುವುದು ScholarBridge ನ ಗುರಿಯಾಗಿದೆ.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಹತಾ ನಿಯಮಗಳು, ಪ್ರಯೋಜನದ ಮೊತ್ತಗಳು, ಅಂತಿಮ ದಿನಾಂಕಗಳು ಮತ್ತು ಅರ್ಜಿ ವಿಧಾನಗಳು ಬದಲಾಗಬಹುದು.",

                    "ಕೆಲವು ಡೇಟಾಬೇಸ್ ದಾಖಲೆಗಳು ಹಳೆಯ ಮಾಹಿತಿಯನ್ನು ಹೊಂದಿರಬಹುದು ಅಥವಾ ಹೆಚ್ಚುವರಿ ಪರಿಶೀಲನೆಯ ಅಗತ್ಯವಿರಬಹುದು.",

                    "ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಸೇರಿವೆ ಅಥವಾ ಎಲ್ಲಾ ದಾಖಲೆಗಳು ಪೂರ್ಣ ಮತ್ತು ಪ್ರಸ್ತುತವಾಗಿವೆ ಎಂದು ScholarBridge ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

                    "ScholarBridge ಮಾಹಿತಿ ಮತ್ತು ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯ ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯನ್ನು ಅನುಸರಿಸಿ."
                ]
            }
        },


        {
            id: "applications",

            en: {
                title: "Scholarship Applications",

                paragraphs: [
                    "ScholarBridge provides educational guidance to help students prepare for scholarship applications.",

                    "The platform does not currently submit scholarship applications on behalf of students.",

                    "Saving a scholarship, completing a document checklist or generating an eligibility report does not constitute an official application.",

                    "Students must submit applications through the appropriate government portal, institution or authorised scholarship provider.",

                    "Final approval, renewal and payment decisions remain with the respective scholarship authorities."
                ]
            },

            kn: {
                title: "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳು",

                paragraphs: [
                    "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳಿಗೆ ಸಿದ್ಧರಾಗಲು ScholarBridge ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ.",

                    "ಪ್ರಸ್ತುತ ವೇದಿಕೆಯು ವಿದ್ಯಾರ್ಥಿಗಳ ಪರವಾಗಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸುವುದಿಲ್ಲ.",

                    "ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಉಳಿಸುವುದು, ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸುವುದು ಅಥವಾ ಅರ್ಹತಾ ವರದಿಯನ್ನು ಸಿದ್ಧಪಡಿಸುವುದು ಅಧಿಕೃತ ಅರ್ಜಿ ಸಲ್ಲಿಕೆಯಲ್ಲ.",

                    "ವಿದ್ಯಾರ್ಥಿಗಳು ಸೂಕ್ತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್, ಸಂಸ್ಥೆ ಅಥವಾ ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೂರೈಕೆದಾರರ ಮೂಲಕ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸಬೇಕು.",

                    "ಅಂತಿಮ ಅನುಮೋದನೆ, ನವೀಕರಣ ಮತ್ತು ಪಾವತಿ ನಿರ್ಧಾರಗಳು ಸಂಬಂಧಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಾಧಿಕಾರಗಳಿಗೆ ಸೇರಿವೆ."
                ]
            }
        },


        {
            id: "third-party",

            en: {
                title: "Third-Party Websites and Services",

                paragraphs: [
                    "ScholarBridge may provide links to government portals, scholarship providers and educational resources.",

                    "External websites operate independently and are subject to their own terms and privacy policies.",

                    "Providing an external link does not establish an official partnership or endorsement.",

                    "The contact form may use a third-party submission service such as Formspree when configured.",

                    "Users should verify the authenticity of external websites before submitting personal information or documents."
                ]
            },

            kn: {
                title: "ತೃತೀಯ ಪಕ್ಷದ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಸೇವೆಗಳು",

                paragraphs: [
                    "ScholarBridge ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೂರೈಕೆದಾರರು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಂಪನ್ಮೂಲಗಳಿಗೆ ಲಿಂಕ್‌ಗಳನ್ನು ಒದಗಿಸಬಹುದು.",

                    "ಬಾಹ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಸ್ವತಂತ್ರವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ ಮತ್ತು ತಮ್ಮದೇ ಆದ ನಿಯಮಗಳು ಹಾಗೂ ಗೌಪ್ಯತಾ ನೀತಿಗಳನ್ನು ಹೊಂದಿರುತ್ತವೆ.",

                    "ಬಾಹ್ಯ ಲಿಂಕ್ ಒದಗಿಸುವುದರಿಂದ ಅಧಿಕೃತ ಪಾಲುದಾರಿಕೆ ಅಥವಾ ಅನುಮೋದನೆ ಸ್ಥಾಪನೆಯಾಗುವುದಿಲ್ಲ.",

                    "ಸರಿಯಾಗಿ ಸಂರಚಿಸಿದಾಗ ಸಂಪರ್ಕ ಫಾರ್ಮ್ Formspree ನಂತಹ ತೃತೀಯ ಪಕ್ಷದ ಸೇವೆಯನ್ನು ಬಳಸಬಹುದು.",

                    "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸುವ ಮೊದಲು ಬಾಹ್ಯ ವೆಬ್‌ಸೈಟ್‌ಗಳ ವಿಶ್ವಾಸಾರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ."
                ]
            }
        },


        {
            id: "privacy",

            en: {
                title: "Privacy and Browser Storage",

                paragraphs: [
                    "Information handling practices are described in the separate ScholarBridge Privacy Policy.",

                    "The current eligibility checker is designed to perform matching within the user's browser without requiring a registered account.",

                    "Saved scholarships, comparisons, document progress and website preferences may be stored locally in the browser.",

                    "Users can manage recognised ScholarBridge browser data using the Privacy Policy page.",

                    "Do not submit passwords, OTPs, Aadhaar numbers, bank account details or confidential documents through the contact form."
                ]
            },

            kn: {
                title: "ಗೌಪ್ಯತೆ ಮತ್ತು ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ",

                paragraphs: [
                    "ಮಾಹಿತಿಯನ್ನು ನಿರ್ವಹಿಸುವ ವಿಧಾನವನ್ನು ScholarBridge ನ ಪ್ರತ್ಯೇಕ ಗೌಪ್ಯತಾ ನೀತಿಯಲ್ಲಿ ವಿವರಿಸಲಾಗಿದೆ.",

                    "ಪ್ರಸ್ತುತ ಅರ್ಹತಾ ಪರಿಶೀಲಕವು ನೋಂದಾಯಿತ ಖಾತೆಯ ಅಗತ್ಯವಿಲ್ಲದೆ ಬಳಕೆದಾರರ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಹೊಂದಾಣಿಕೆಯನ್ನು ನಿರ್ವಹಿಸುವಂತೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.",

                    "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು, ಹೋಲಿಕೆಗಳು, ದಾಖಲೆಗಳ ಪ್ರಗತಿ ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಆದ್ಯತೆಗಳನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಬಹುದು.",

                    "ಗೌಪ್ಯತಾ ನೀತಿ ಪುಟದ ಮೂಲಕ ಗುರುತಿಸಲಾದ ScholarBridge ಬ್ರೌಸರ್ ಡೇಟಾವನ್ನು ನಿರ್ವಹಿಸಬಹುದು.",

                    "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಮೂಲಕ ಪಾಸ್‌ವರ್ಡ್, OTP, ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಲ್ಲಿಸಬೇಡಿ."
                ]
            }
        },


        {
            id: "intellectual-property",

            en: {
                title: "Intellectual Property",

                paragraphs: [
                    "Original ScholarBridge content, branding, interface designs and project materials may be protected by applicable intellectual property laws.",

                    "Government scheme names, logos and third-party materials remain subject to the rights of their respective owners.",

                    "Students may use the platform's guidance and generated reports for legitimate personal educational purposes.",

                    "Reuse and redistribution of source code are subject to applicable licences and ownership rights.",

                    "Nothing in this section restricts lawful use permitted by applicable law or an applicable licence."
                ]
            },

            kn: {
                title: "ಬೌದ್ಧಿಕ ಆಸ್ತಿ",

                paragraphs: [
                    "ScholarBridge ನ ಮೂಲ ವಿಷಯ, ಬ್ರ್ಯಾಂಡಿಂಗ್, ವಿನ್ಯಾಸಗಳು ಮತ್ತು ಯೋಜನಾ ಸಾಮಗ್ರಿಗಳು ಅನ್ವಯಿಸುವ ಬೌದ್ಧಿಕ ಆಸ್ತಿ ಕಾನೂನುಗಳಿಂದ ರಕ್ಷಿಸಲ್ಪಡಬಹುದು.",

                    "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಹೆಸರುಗಳು, ಲೋಗೋಗಳು ಮತ್ತು ತೃತೀಯ ಪಕ್ಷದ ಸಾಮಗ್ರಿಗಳು ಸಂಬಂಧಿತ ಮಾಲೀಕರ ಹಕ್ಕುಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.",

                    "ವಿದ್ಯಾರ್ಥಿಗಳು ವೇದಿಕೆಯ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ವರದಿಗಳನ್ನು ನ್ಯಾಯಸಮ್ಮತ ವೈಯಕ್ತಿಕ ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಬಳಸಬಹುದು.",

                    "ಮೂಲ ಕೋಡ್‌ನ ಮರುಬಳಕೆ ಮತ್ತು ಮರುವಿತರಣೆಯು ಅನ್ವಯಿಸುವ ಪರವಾನಗಿ ಮತ್ತು ಮಾಲೀಕತ್ವದ ಹಕ್ಕುಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತದೆ.",

                    "ಕಾನೂನು ಅಥವಾ ಪರವಾನಗಿ ಅನುಮತಿಸುವ ನ್ಯಾಯಸಮ್ಮತ ಬಳಕೆಯನ್ನು ಈ ವಿಭಾಗ ನಿರ್ಬಂಧಿಸುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "availability",

            en: {
                title: "Website Availability",

                paragraphs: [
                    "ScholarBridge is intended to be available online, subject to internet connectivity and hosting availability.",

                    "The website may occasionally be unavailable due to maintenance, updates, technical issues or external service interruptions.",

                    "Features and scholarship records may be updated, modified or removed to improve the platform.",

                    "Users should maintain independent records of important scholarship deadlines and application information.",

                    "Uninterrupted access and permanent availability of every feature are not guaranteed."
                ]
            },

            kn: {
                title: "ವೆಬ್‌ಸೈಟ್ ಲಭ್ಯತೆ",

                paragraphs: [
                    "ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಮತ್ತು ಹೋಸ್ಟಿಂಗ್ ಲಭ್ಯತೆಗೆ ಒಳಪಟ್ಟು ScholarBridge ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಲಭ್ಯವಾಗುವ ಉದ್ದೇಶ ಹೊಂದಿದೆ.",

                    "ನಿರ್ವಹಣೆ, ನವೀಕರಣಗಳು, ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳು ಅಥವಾ ಬಾಹ್ಯ ಸೇವೆಗಳ ಅಡಚಣೆಗಳಿಂದ ವೆಬ್‌ಸೈಟ್ ಕೆಲವೊಮ್ಮೆ ಲಭ್ಯವಿಲ್ಲದಿರಬಹುದು.",

                    "ವೇದಿಕೆಯನ್ನು ಸುಧಾರಿಸಲು ವೈಶಿಷ್ಟ್ಯಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ದಾಖಲೆಗಳನ್ನು ನವೀಕರಿಸಬಹುದು, ಬದಲಾಯಿಸಬಹುದು ಅಥವಾ ತೆಗೆದುಹಾಕಬಹುದು.",

                    "ಪ್ರಮುಖ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಂತಿಮ ದಿನಾಂಕಗಳು ಮತ್ತು ಅರ್ಜಿ ಮಾಹಿತಿಯ ಸ್ವತಂತ್ರ ದಾಖಲೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ.",

                    "ನಿರಂತರ ಪ್ರವೇಶ ಮತ್ತು ಪ್ರತಿಯೊಂದು ವೈಶಿಷ್ಟ್ಯದ ಶಾಶ್ವತ ಲಭ್ಯತೆಯನ್ನು ಖಾತರಿಪಡಿಸಲಾಗುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "liability",

            en: {
                title: "Limitation of Liability",

                paragraphs: [
                    "ScholarBridge provides general educational information and preliminary scholarship guidance, not official eligibility decisions or financial guarantees.",

                    "To the extent permitted by applicable law, the project operator is not responsible for scholarship decisions made independently by external authorities or losses arising solely from inaccurate information supplied by users.",

                    "ScholarBridge cannot control the availability or decisions of independent scholarship providers.",

                    "Nothing in these terms excludes liability for fraud, wilful misconduct or any other liability that cannot lawfully be excluded."
                ]
            },

            kn: {
                title: "ಹೊಣೆಗಾರಿಕೆಯ ಮಿತಿ",

                paragraphs: [
                    "ScholarBridge ಸಾಮಾನ್ಯ ಶೈಕ್ಷಣಿಕ ಮಾಹಿತಿ ಮತ್ತು ಪ್ರಾಥಮಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತದೆ. ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿರ್ಧಾರ ಅಥವಾ ಹಣಕಾಸಿನ ಖಾತರಿಯನ್ನು ನೀಡುವುದಿಲ್ಲ.",

                    "ಕಾನೂನು ಅನುಮತಿಸುವ ಮಟ್ಟಿಗೆ ಬಾಹ್ಯ ಪ್ರಾಧಿಕಾರಗಳ ಸ್ವತಂತ್ರ ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿರ್ಧಾರಗಳಿಗೆ ಅಥವಾ ಬಳಕೆದಾರರು ನೀಡಿದ ತಪ್ಪು ಮಾಹಿತಿಯಿಂದ ಮಾತ್ರ ಉಂಟಾಗುವ ನಷ್ಟಗಳಿಗೆ ಯೋಜನಾ ನಿರ್ವಾಹಕರು ಜವಾಬ್ದಾರರಾಗಿರುವುದಿಲ್ಲ.",

                    "ಸ್ವತಂತ್ರ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೂರೈಕೆದಾರರ ಲಭ್ಯತೆ ಅಥವಾ ನಿರ್ಧಾರಗಳನ್ನು ScholarBridge ನಿಯಂತ್ರಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",

                    "ವಂಚನೆ, ಉದ್ದೇಶಪೂರ್ವಕ ದುರ್ವರ್ತನೆ ಅಥವಾ ಕಾನೂನುಬದ್ಧವಾಗಿ ಹೊರಗಿಡಲಾಗದ ಹೊಣೆಗಾರಿಕೆಯನ್ನು ಈ ನಿಯಮಗಳು ಹೊರಗಿಡುವುದಿಲ್ಲ."
                ]
            }
        },


        {
            id: "law",

            en: {
                title: "Applicable Law and Updates",

                paragraphs: [
                    "ScholarBridge is designed primarily for students in India and is intended to operate in accordance with applicable Indian laws.",

                    "These terms may be updated when new features are introduced or legal requirements change.",

                    "The last updated date identifies the latest revision of these terms.",

                    "Material changes should be communicated appropriately and additional consent obtained where legally required.",

                    "Any dispute resolution arrangements must respect applicable law and the legal rights of users."
                ]
            },

            kn: {
                title: "ಅನ್ವಯಿಸುವ ಕಾನೂನು ಮತ್ತು ನವೀಕರಣಗಳು",

                paragraphs: [
                    "ScholarBridge ಮುಖ್ಯವಾಗಿ ಭಾರತದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ ಮತ್ತು ಅನ್ವಯಿಸುವ ಭಾರತೀಯ ಕಾನೂನುಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಉದ್ದೇಶ ಹೊಂದಿದೆ.",

                    "ಹೊಸ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಪರಿಚಯಿಸಿದಾಗ ಅಥವಾ ಕಾನೂನು ನಿಯಮಗಳು ಬದಲಾದಾಗ ಈ ನಿಯಮಗಳನ್ನು ನವೀಕರಿಸಬಹುದು.",

                    "ಕೊನೆಯ ನವೀಕರಣ ದಿನಾಂಕವು ಈ ನಿಯಮಗಳ ಇತ್ತೀಚಿನ ಪರಿಷ್ಕರಣೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.",

                    "ಪ್ರಮುಖ ಬದಲಾವಣೆಗಳನ್ನು ಸೂಕ್ತವಾಗಿ ತಿಳಿಸಬೇಕು ಮತ್ತು ಕಾನೂನಿನ ಪ್ರಕಾರ ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಹೆಚ್ಚುವರಿ ಒಪ್ಪಿಗೆಯನ್ನು ಪಡೆಯಬೇಕು.",

                    "ವಿವಾದ ಪರಿಹಾರ ವ್ಯವಸ್ಥೆಯು ಅನ್ವಯಿಸುವ ಕಾನೂನು ಮತ್ತು ಬಳಕೆದಾರರ ಕಾನೂನುಬದ್ಧ ಹಕ್ಕುಗಳನ್ನು ಗೌರವಿಸಬೇಕು."
                ]
            }
        },


        {
            id: "contact",

            en: {
                title: "Contact and Grievances",

                paragraphs: [
                    "Users may use the Contact Us page to ask questions, report technical issues or request corrections to scholarship information.",

                    "Please explain your enquiry clearly without including unnecessary confidential information.",

                    "Questions concerning official scholarship approval, rejection or payment should be directed to the relevant scholarship authority.",

                    "The project operator's identity, working contact details and any legally required grievance contact information must be confirmed before public deployment."
                ]
            },

            kn: {
                title: "ಸಂಪರ್ಕ ಮತ್ತು ದೂರುಗಳು",

                paragraphs: [
                    "ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಲು, ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಲು ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯ ತಿದ್ದುಪಡಿಯನ್ನು ವಿನಂತಿಸಲು ಸಂಪರ್ಕ ಪುಟವನ್ನು ಬಳಸಬಹುದು.",

                    "ಅನಗತ್ಯ ಗೌಪ್ಯ ಮಾಹಿತಿಯನ್ನು ಸೇರಿಸದೆ ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸಿ.",

                    "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆ, ನಿರಾಕರಣೆ ಅಥವಾ ಪಾವತಿಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಶ್ನೆಗಳನ್ನು ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರಕ್ಕೆ ಸಲ್ಲಿಸಬೇಕು.",

                    "ಸಾರ್ವಜನಿಕ ಬಿಡುಗಡೆಗೆ ಮೊದಲು ಯೋಜನಾ ನಿರ್ವಾಹಕರ ಗುರುತು, ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಸಂಪರ್ಕ ವಿವರಗಳು ಮತ್ತು ಕಾನೂನಿನ ಪ್ರಕಾರ ಅಗತ್ಯವಿರುವ ದೂರು ಪರಿಹಾರ ಸಂಪರ್ಕ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕರಿಸಬೇಕು."
                ]
            }
        }

    ];


    /* ======================================
       2. KANNADA INTERFACE TRANSLATIONS
       ====================================== */

    const kannada = {

        tag:
            "ಪಾರದರ್ಶಕತೆ ಮತ್ತು ಜವಾಬ್ದಾರಿ",

        title:
            "ಬಳಕೆಯ ನಿಯಮಗಳು",

        subtitle:
            "ವಿಶ್ವಾಸಾರ್ಹ, ಜವಾಬ್ದಾರಿಯುತ ಮತ್ತು ಸುಲಭವಾಗಿ ಪ್ರವೇಶಿಸಬಹುದಾದ ಶೈಕ್ಷಣಿಕ ವೇದಿಕೆಗಾಗಿ ಸ್ಪಷ್ಟ ಮಾರ್ಗಸೂಚಿಗಳು.",

        updated:
            "ಕೊನೆಯ ನವೀಕರಣ:",

        print:
            "ಮುದ್ರಿಸಿ / PDF ಆಗಿ ಉಳಿಸಿ",

        freeTitle:
            "ಉಚಿತ ಶೈಕ್ಷಣಿಕ ಪ್ರವೇಶ",

        freeText:
            "ನೋಂದಣಿ ಅಥವಾ ಸೇವಾ ಶುಲ್ಕವಿಲ್ಲದೆ ನಮ್ಮ ಶೈಕ್ಷಣಿಕ ಪರಿಕರಗಳನ್ನು ಬಳಸಿ.",

        responsibleTitle:
            "ಜವಾಬ್ದಾರಿಯುತ ಬಳಕೆ",

        responsibleText:
            "ಶೈಕ್ಷಣಿಕ ಉದ್ದೇಶಗಳಿಗಾಗಿ ScholarBridge ಅನ್ನು ಪ್ರಾಮಾಣಿಕವಾಗಿ ಮತ್ತು ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸಿ.",

        independentTitle:
            "ಸ್ವತಂತ್ರ ವೇದಿಕೆ",

        independentText:
            "ScholarBridge ಸ್ವತಂತ್ರ ಉಪಕ್ರಮವಾಗಿದ್ದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಅಲ್ಲ.",

        noticeTitle:
            "ಪ್ರಮುಖ ಮಾಹಿತಿ",

        noticeText:
            "ScholarBridge ಪ್ರಾಥಮಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ಒದಗಿಸುತ್ತದೆ. ಅಂತಿಮ ಅರ್ಹತೆ, ಆಯ್ಕೆ, ಅನುಮೋದನೆ ಮತ್ತು ಪಾವತಿ ನಿರ್ಧಾರಗಳನ್ನು ಸಂಬಂಧಿತ ಪ್ರಾಧಿಕಾರಗಳು ತೆಗೆದುಕೊಳ್ಳುತ್ತವೆ.",

        summaryTitle:
            "ಬಳಕೆಯ ನಿಯಮಗಳು – ಸಂಕ್ಷಿಪ್ತ ಸಾರಾಂಶ",

        summary1:
            "ScholarBridge ಬಳಸುವುದು ಉಚಿತ.",

        summary2:
            "ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆಯನ್ನು ಖಾತರಿಪಡಿಸುವುದಿಲ್ಲ.",

        summary3:
            "ಅಧಿಕೃತ ಮೂಲಗಳ ಮೂಲಕ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

        summary4:
            "ಪಾಸ್‌ವರ್ಡ್, OTP ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",

        summary5:
            "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸಿ.",

        summary6:
            "ವೇದಿಕೆಯನ್ನು ಜವಾಬ್ದಾರಿಯಿಂದ ಬಳಸಿ.",

        summaryNote:
            "ಈ ಸಾರಾಂಶವು ಸಂಪೂರ್ಣ ಬಳಕೆಯ ನಿಯಮಗಳಿಗೆ ಪರ್ಯಾಯವಲ್ಲ.",

        contents:
            "ವಿಷಯಗಳ ಪಟ್ಟಿ",

        resources:
            "ಸಂಬಂಧಿತ ಸಂಪನ್ಮೂಲಗಳು",

        privacy:
            "ಗೌಪ್ಯತಾ ನೀತಿ",

        privacyText:
            "ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.",

        faq:
            "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",

        faqText:
            "ಸಾಮಾನ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಗಳನ್ನು ಹುಡುಕಿ.",

        about:
            "ನಮ್ಮ ಕುರಿತು",

        aboutText:
            "ನಮ್ಮ ಧ್ಯೇಯ ಮತ್ತು ದೃಷ್ಟಿಕೋನದ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",

        contact:
            "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",

        contactText:
            "ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ ಅಥವಾ ತಪ್ಪಾದ ಮಾಹಿತಿಯನ್ನು ವರದಿ ಮಾಡಿ.",

        ctaTitle:
            "ಈ ನಿಯಮಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿವೆಯೇ?",

        ctaText:
            "ScholarBridge ಮತ್ತು ಅದರ ಸೇವೆಗಳ ಕುರಿತು ಹೆಚ್ಚಿನ ಸ್ಪಷ್ಟೀಕರಣಕ್ಕಾಗಿ ನಮ್ಮ ತಂಡವನ್ನು ಸಂಪರ್ಕಿಸಿ.",

        home:
            "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",

        footer:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    /* ======================================
       3. PRESERVE ORIGINAL ENGLISH TEXT
       ====================================== */

    const translationElements = Array.from(

        document.querySelectorAll("[data-terms-key]")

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
            ? "kn"
            : "en";

    }


    /* ======================================
       5. VALIDATE TERMS
       ====================================== */

    function validateTerms() {

        const ids = new Set();

        terms.forEach(item => {

            if (
                !item.id ||
                ids.has(item.id)
            ) {

                throw new Error(
                    "Invalid or duplicate terms section ID."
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

                        "Missing terms content: " + item.id

                    );

                }

            });

        });

    }


    /* ======================================
       6. GENERATE TERMS CONTENT
       ====================================== */

    let renderedLanguage = "";
    let activeSection = "";
    let ready = false;

    function renderTerms() {

        const language = getLanguage();

        const sectionFragment =
            document.createDocumentFragment();

        const contentsFragment =
            document.createDocumentFragment();

        terms.forEach((item, index) => {

            const content = item[language];

            const section =
                document.createElement("section");

            section.className = "terms-card";
            section.id = "terms-" + item.id;

            const headingWrapper =
                document.createElement("div");

            headingWrapper.className =
                "terms-section-heading";

            const number =
                document.createElement("span");

            number.className = "terms-number";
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

            link.className = "terms-contents-link";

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
            ".terms-contents-link"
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

        get("termsDate").dateTime = LAST_UPDATED;

        get("termsDate").textContent =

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

            const key = element.dataset.termsKey;

            const text = language === "kn"

                ? kannada[key] ||
                  originalEnglish.get(element)

                : originalEnglish.get(element);

            if (element.textContent !== text) {

                element.textContent = text;

            }

        });

        document.title = language === "kn"

            ? "ಬಳಕೆಯ ನಿಯಮಗಳು | ScholarBridge"

            : "Terms of Use | ScholarBridge";

        const contentsNav =
            contentsContainer.closest("nav");

        if (contentsNav) {

            contentsNav.setAttribute(

                "aria-label",

                language === "kn"

                    ? "ಬಳಕೆಯ ನಿಯಮಗಳ ವಿಷಯಗಳು"

                    : "Terms of Use contents"

            );

        }

        if (renderedLanguage !== language) {

            renderTerms();

        }

        renderDate();

    }


    /* ======================================
       10. PRINT AND PDF FUNCTION
       ====================================== */

    function printTerms() {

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

            validateTerms();

            get("year").textContent =
                new Date().getFullYear();

            applyTranslations();

            ready = true;

            get("printTerms").disabled = false;

            get("printTerms").addEventListener(

                "click",

                printTerms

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

                {
                    passive: true
                }

            );

            window.addEventListener(

                "resize",

                scheduleScrollUpdate

            );

            contentsContainer.addEventListener(

                "click",

                event => {

                    const link = event.target.closest(

                        ".terms-contents-link"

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

                "ScholarBridge Terms of Use loaded successfully!"

            );

            console.log(

                "Terms of Use sections:",

                terms.length

            );

            console.log(

                "Supported languages: English and Kannada"

            );

            const missingTranslations =
                translationElements.filter(element =>

                    !kannada[element.dataset.termsKey]

                );

            console.log(

                "Missing interface translations:",

                missingTranslations.length

            );

        } catch (error) {

            ready = false;

            get("printTerms").disabled = true;

            get("termsError").hidden = false;

            console.error(

                "Terms of Use error:",

                error

            );

        }

    }


    /* ======================================
       12. PUBLIC API
       ====================================== */

    window.ScholarTerms = {

        getSectionCount: () => ready ? terms.length : 0,

        getLanguage: getLanguage,

        getLastUpdated: () => LAST_UPDATED,

        getActiveSection: () => activeSection,

        printTerms: printTerms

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
