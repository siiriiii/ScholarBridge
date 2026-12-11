
/* ==========================================
   SCHOLARBRIDGE - CONTACT PAGE ENGINE
   ========================================== */

(function () {

    "use strict";


    /* ======================================
       1. FORMSPREE CONFIGURATION
       ====================================== */

    // Replace this with your actual Formspree endpoint.

    const FORM_ENDPOINT =
        "https://formspree.io/f/mzegevbn";

    const MAX_MESSAGE_LENGTH = 2000;


    /* ======================================
       2. HTML ELEMENTS
       ====================================== */

    const form = document.getElementById("contactForm");

    if (!form) {
        return;
    }

    const nameInput =
        document.getElementById("contactName");

    const emailInput =
        document.getElementById("contactEmail");

    const categoryInput =
        document.getElementById("contactCategory");

    const subjectInput =
        document.getElementById("contactSubject");

    const messageInput =
        document.getElementById("contactMessage");

    const consentInput =
        document.getElementById("contactConsent");

    const characterCount =
        document.getElementById("contactCharacterCount");

    const submitButton =
        document.getElementById("contactSubmit");

    const resetButton =
        document.getElementById("contactReset");

    const statusBox =
        document.getElementById("contactStatus");

    let isSubmitting = false;

    let currentStatusKey = null;

    let currentStatusType = "info";


    /* ======================================
       3. KANNADA TRANSLATIONS
       ====================================== */

    const kannada = {

        heroTag:
            "ನಿಮಗೆ ಸಹಾಯ ಮಾಡಲು ನಾವು ಇಲ್ಲಿದ್ದೇವೆ",

        heroTitle:
            "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",

        heroDescription:
            "ಪ್ರಶ್ನೆ, ಸಲಹೆ ಅಥವಾ ಪ್ರತಿಕ್ರಿಯೆ ಇದೆಯೇ? ScholarBridge ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿಯನ್ನು ಹೆಚ್ಚು ಸುಲಭವಾಗಿ ಲಭ್ಯವಾಗುವಂತೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡಿ.",

        introTitle:
            "ನಾವು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?",

        introDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗದರ್ಶನ, ತಪ್ಪು ಮಾಹಿತಿಯ ವರದಿ ಅಥವಾ ನಮ್ಮ ವೇದಿಕೆಯನ್ನು ಸುಧಾರಿಸುವ ಸಲಹೆಗಳಿಗಾಗಿ ಕೆಳಗಿನ ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಬಳಸಿ.",

        formTitle:
            "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ",

        formDescription:
            "ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ. ನಕ್ಷತ್ರ ಚಿಹ್ನೆ ಹೊಂದಿರುವ ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳು ಕಡ್ಡಾಯವಾಗಿವೆ.",

        fullName:
            "ಪೂರ್ಣ ಹೆಸರು",

        email:
            "ಇಮೇಲ್ ವಿಳಾಸ",

        category:
            "ವಿಚಾರಣೆಯ ವರ್ಗ",

        selectCategory:
            "ಒಂದು ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ",

        category1:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯ",

        category2:
            "ತಪ್ಪಾದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ",

        category3:
            "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆ",

        category4:
            "ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಸಲಹೆಗಳು",

        category5:
            "ಸಹಯೋಗ",

        category6:
            "ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ",

        subject:
            "ವಿಷಯ",

        message:
            "ಸಂದೇಶ",

        namePlaceholder:
            "ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",

        emailPlaceholder:
            "ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ",

        subjectPlaceholder:
            "ಸಂಕ್ಷಿಪ್ತ ವಿಷಯವನ್ನು ನಮೂದಿಸಿ",

        messagePlaceholder:
            "ನಿಮ್ಮ ವಿಚಾರಣೆಯನ್ನು ವಿವರವಾಗಿ ಬರೆಯಿರಿ",

        privacyTitle:
            "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಿ",

        privacyDescription:
            "ನಿಮ್ಮ ಸಂದೇಶದಲ್ಲಿ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು ಅಥವಾ ಗೌಪ್ಯ ದಾಖಲೆಗಳನ್ನು ಸೇರಿಸಬೇಡಿ.",

        consentText:
            "ನನ್ನ ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಲು ನನ್ನ ಹೆಸರು, ಇಮೇಲ್ ವಿಳಾಸ ಮತ್ತು ಸಂದೇಶವನ್ನು Formspree ಮೂಲಕ ScholarBridge ಗೆ ಕಳುಹಿಸಲು ನಾನು ಒಪ್ಪುತ್ತೇನೆ.",

        serviceNote:
            "ಈ ಫಾರ್ಮ್ ಮೂರನೇ ಪಕ್ಷದ ಸಲ್ಲಿಕೆ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ.",

        servicePrivacy:
            "Formspree ಗೌಪ್ಯತಾ ನೀತಿ",

        reset:
            "ಫಾರ್ಮ್ ತೆರವುಗೊಳಿಸಿ",

        support1Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯ",

        support1Description:
            "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಅವಕಾಶಗಳನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ಅವಶ್ಯಕತೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ.",

        checkEligibility:
            "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",

        support2Title:
            "ತಾಂತ್ರಿಕ ಸಹಾಯ",

        support2Description:
            "ಕಾರ್ಯನಿರ್ವಹಿಸದ ಲಿಂಕ್‌ಗಳು, ಪ್ರದರ್ಶನ ಸಮಸ್ಯೆಗಳು, ತಪ್ಪಾದ ಫಲಿತಾಂಶಗಳು ಅಥವಾ ಇತರ ವೆಬ್‌ಸೈಟ್ ಸಮಸ್ಯೆಗಳನ್ನು ವರದಿ ಮಾಡಿ.",

        reportIssue:
            "ತಾಂತ್ರಿಕ ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ",

        support3Title:
            "ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ಸಲಹೆಗಳು",

        support3Description:
            "ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿಗಳಿಗಾಗಿ ScholarBridge ಅನ್ನು ಸುಧಾರಿಸಲು ನಿಮ್ಮ ಆಲೋಚನೆಗಳು ಮತ್ತು ಸಲಹೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.",

        shareFeedback:
            "ಪ್ರತಿಕ್ರಿಯೆ ಹಂಚಿಕೊಳ್ಳಿ",

        support4Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ ತಿದ್ದುಪಡಿ",

        support4Description:
            "ತಪ್ಪಾದ ಗಡುವು, ಅರ್ಹತಾ ಷರತ್ತು ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ವಿವರ ಕಂಡುಬಂದಿದೆಯೇ? ಅದನ್ನು ಸರಿಪಡಿಸಲು ನಮಗೆ ಸಹಾಯ ಮಾಡಿ.",

        reportCorrection:
            "ತಪ್ಪಾದ ಮಾಹಿತಿಯನ್ನು ವರದಿ ಮಾಡಿ",

        responseTitle:
            "ಪ್ರತಿಕ್ರಿಯೆಯ ಮಾಹಿತಿ",

        responseDescription:
            "ScholarBridge ಸಮುದಾಯ ಆಧಾರಿತ ಯೋಜನೆಯಾಗಿದೆ. ಪ್ರತಿಕ್ರಿಯೆಯು ತಂಡದ ಲಭ್ಯತೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ ಮತ್ತು ನಿರ್ದಿಷ್ಟ ಸಮಯದೊಳಗೆ ಉತ್ತರದ ಖಾತರಿ ಇಲ್ಲ.",

        officialTag:
            "ಅಧಿಕೃತ ಸಂಪನ್ಮೂಲಗಳು",

        officialTitle:
            "ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯ",

        officialDescription:
            "ಅರ್ಜಿ ಸ್ಥಿತಿ, ಪಾವತಿ ವಿಳಂಬ, ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿರ್ಧಾರಗಳು ಮತ್ತು ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ದೂರುಗಳಿಗಾಗಿ ಸಂಬಂಧಿತ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",

        sspTitle:
            "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",

        sspDescription:
            "ಅರ್ಜಿ ಮತ್ತು ಯೋಜನೆಗೆ ಸಂಬಂಧಿಸಿದ ಮಾಹಿತಿಗಾಗಿ ಕರ್ನಾಟಕದ ಅಧಿಕೃತ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್.",

        visitSSP:
            "SSP ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",

        nspTitle:
            "ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್",

        nspDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ, ನೋಂದಣಿ ಮತ್ತು ಸಂಬಂಧಿತ ಸೇವೆಗಳಿಗಾಗಿ ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಪೋರ್ಟಲ್.",

        visitNSP:
            "NSP ಪೋರ್ಟಲ್‌ಗೆ ಭೇಟಿ ನೀಡಿ",

        questionsTitle:
            "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುವ ಮೊದಲು",

        question1:
            "ScholarBridge ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಆಗಿದೆಯೇ?",

        answer1:
            "ಇಲ್ಲ. ScholarBridge ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಯೋಜನೆಯಾಗಿದೆ ಮತ್ತು ಸರ್ಕಾರದೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ.",

        question2:
            "ScholarBridge ನನ್ನ ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಅನುಮೋದಿಸಬಹುದೇ?",

        answer2:
            "ಇಲ್ಲ. ವಿದ್ಯಾರ್ಥಿವೇತನ ಅನುಮೋದನೆಯನ್ನು ಸಂಬಂಧಿತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪ್ರಾಧಿಕಾರ ನಿರ್ವಹಿಸುತ್ತದೆ. ScholarBridge ಮಾರ್ಗದರ್ಶನವನ್ನು ಮಾತ್ರ ಒದಗಿಸುತ್ತದೆ.",

        question3:
            "ScholarBridge ಬಳಸಲು ಶುಲ್ಕವಿದೆಯೇ?",

        answer3:
            "ಇಲ್ಲ. ScholarBridge ತನ್ನ ವೈಶಿಷ್ಟ್ಯಗಳನ್ನು ಬಳಸಲು ವಿದ್ಯಾರ್ಥಿಗಳಿಂದ ಶುಲ್ಕವನ್ನು ಪಡೆಯುವುದಿಲ್ಲ.",

        question4:
            "ನನ್ನ ವಿದ್ಯಾರ್ಥಿವೇತನ ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಕಳುಹಿಸಬಹುದೇ?",

        answer4:
            "ಇಲ್ಲ. ಈ ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಮೂಲಕ ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಳನ್ನು ಕಳುಹಿಸಬೇಡಿ. ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಅಧಿಕೃತ ಅರ್ಜಿ ಮಾರ್ಗಗಳ ಮೂಲಕ ಮಾತ್ರ ಸಲ್ಲಿಸಿ.",

        noticeTitle:
            "ಪ್ರಮುಖ ಸೂಚನೆ",

        noticeDescription:
            "ScholarBridge ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಅನುಮೋದಿಸಲು, ಸರ್ಕಾರಿ ಪಾವತಿಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ಅಥವಾ ಅರ್ಹತೆಯ ಖಾತರಿ ನೀಡಲು ಸಾಧ್ಯವಿಲ್ಲ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ಮಾಹಿತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

        ctaTitle:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?",

        ctaDescription:
            "ಲಭ್ಯವಿರುವ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿಯನ್ನು ಅನ್ವೇಷಿಸಿ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಆರ್ಥಿಕ ನೆರವಿನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ.",

        applicationGuide:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿ",

        footerText:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    /* ======================================
       4. DYNAMIC STATUS MESSAGES
       ====================================== */

    const messages = {

        en: {

            send: "Send Message",

            sending: "Sending Message...",

            characters: "characters",

            success:
                "Your message has been accepted by the submission service. Thank you for contacting ScholarBridge.",

            failure:
                "Your message could not be submitted. Please try again later.",

            networkError:
                "Submission could not be confirmed. Check your internet connection before trying again.",

            rateLimit:
                "The contact service is temporarily limited. Please try again later.",

            configuration:
                "The contact form has not been configured yet. Message submission is currently unavailable.",

            invalidName:
                "Please enter a name containing at least 2 characters.",

            invalidEmail:
                "Please enter a valid email address.",

            invalidCategory:
                "Please select an enquiry category.",

            invalidSubject:
                "Please enter a subject containing at least 5 characters.",

            invalidMessage:
                "Please enter a message containing between 10 and 2000 characters.",

            invalidConsent:
                "Please agree to the information processing notice before submitting.",

            cleared:
                "The contact form has been cleared."

        },

        kn: {

            send: "ಸಂದೇಶ ಕಳುಹಿಸಿ",

            sending: "ಸಂದೇಶ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ...",

            characters: "ಅಕ್ಷರಗಳು",

            success:
                "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಸಲ್ಲಿಕೆ ಸೇವೆ ಸ್ವೀಕರಿಸಿದೆ. ScholarBridge ಅನ್ನು ಸಂಪರ್ಕಿಸಿದ್ದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು.",

            failure:
                "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಸಲ್ಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

            networkError:
                "ಸಂದೇಶ ಸಲ್ಲಿಕೆಯನ್ನು ದೃಢಪಡಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸುವ ಮೊದಲು ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ.",

            rateLimit:
                "ಸಂಪರ್ಕ ಸೇವೆಯು ತಾತ್ಕಾಲಿಕವಾಗಿ ಸೀಮಿತವಾಗಿದೆ. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",

            configuration:
                "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ಇನ್ನೂ ಕಾನ್ಫಿಗರ್ ಆಗಿಲ್ಲ. ಸಂದೇಶ ಸಲ್ಲಿಕೆ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ.",

            invalidName:
                "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಎರಡು ಅಕ್ಷರಗಳ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",

            invalidEmail:
                "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಿ.",

            invalidCategory:
                "ದಯವಿಟ್ಟು ವಿಚಾರಣೆಯ ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",

            invalidSubject:
                "ದಯವಿಟ್ಟು ಕನಿಷ್ಠ ಐದು ಅಕ್ಷರಗಳ ವಿಷಯವನ್ನು ನಮೂದಿಸಿ.",

            invalidMessage:
                "ದಯವಿಟ್ಟು 10 ರಿಂದ 2000 ಅಕ್ಷರಗಳ ನಡುವಿನ ಸಂದೇಶವನ್ನು ನಮೂದಿಸಿ.",

            invalidConsent:
                "ಸಲ್ಲಿಸುವ ಮೊದಲು ಮಾಹಿತಿ ಸಂಸ್ಕರಣೆಯ ಸೂಚನೆಗೆ ಒಪ್ಪಿಗೆ ನೀಡಿ.",

            cleared:
                "ಸಂಪರ್ಕ ಫಾರ್ಮ್ ತೆರವುಗೊಳಿಸಲಾಗಿದೆ."

        }

    };


    /* ======================================
       5. PRESERVE ORIGINAL ENGLISH TEXT
       ====================================== */

    const translatedElements = Array.from(
        document.querySelectorAll("[data-contact-key]")
    );

    const placeholderElements = Array.from(
        document.querySelectorAll("[data-contact-placeholder]")
    );

    const originalText = new WeakMap();

    const originalPlaceholders = new WeakMap();

    translatedElements.forEach(element => {

        originalText.set(
            element,
            element.textContent.trim().replace(/\s+/g, " ")
        );

        element.setAttribute("data-no-translate", "");

    });

    placeholderElements.forEach(element => {

        originalPlaceholders.set(
            element,
            element.getAttribute("placeholder") || ""
        );

        element.setAttribute("data-no-translate", "");

    });


    /* ======================================
       6. LANGUAGE FUNCTIONS
       ====================================== */

    function getLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage === "function"
        ) {

            return window.ScholarLanguage.getLanguage() === "kn"
                ? "kn"
                : "en";

        }

        return document.documentElement.lang === "kn"
            ? "kn"
            : "en";

    }


    function getMessage(key) {

        const language = getLanguage();

        return messages[language][key]
            || messages.en[key]
            || key;

    }


    function applyTranslations() {

        const language = getLanguage();

        translatedElements.forEach(element => {

            const key = element.dataset.contactKey;

            const translated = language === "kn"
                ? kannada[key] || originalText.get(element)
                : originalText.get(element);

            if (element.textContent !== translated) {

                element.textContent = translated;

            }

        });

        placeholderElements.forEach(element => {

            const key = element.dataset.contactPlaceholder;

            const translated = language === "kn"
                ? kannada[key] || originalPlaceholders.get(element)
                : originalPlaceholders.get(element);

            if (
                element.getAttribute("placeholder") !== translated
            ) {

                element.setAttribute(
                    "placeholder",
                    translated
                );

            }

        });

        document.title = language === "kn"
            ? "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ | ScholarBridge"
            : "Contact Us | ScholarBridge";

        updateCharacterCount();

        updateSubmitButton();

        if (currentStatusKey) {

            showStatus(
                currentStatusKey,
                currentStatusType
            );

        }

    }


    /* ======================================
       7. CHECK FORMSPREE CONFIGURATION
       ====================================== */

    function isConfigured() {

        try {

            const url = new URL(FORM_ENDPOINT);

            return (
                url.origin === "https://formspree.io" &&
                /^\/f\/[a-zA-Z0-9]+\/?$/.test(url.pathname) &&
                !FORM_ENDPOINT.includes("YOUR_FORM_ID") &&
                !url.search &&
                !url.hash
            );

        } catch (error) {

            return false;

        }

    }


    /* ======================================
       8. CHARACTER COUNTER
       ====================================== */

    function updateCharacterCount() {

        const length = messageInput.value.length;

        characterCount.textContent =
            length +
            " / " +
            MAX_MESSAGE_LENGTH +
            " " +
            getMessage("characters");

        characterCount.classList.toggle(
            "near-limit",
            length >= 1800
        );

    }


    /* ======================================
       9. STATUS MESSAGES
       ====================================== */

    function showStatus(key, type = "info") {

        currentStatusKey = key;

        currentStatusType = type;

        statusBox.className =
            "contact-status " + type;

        statusBox.hidden = false;

        const text = getMessage(key);

        if (statusBox.textContent !== text) {

            statusBox.textContent = text;

        }

    }


    function hideStatus() {

        currentStatusKey = null;

        statusBox.hidden = true;

        statusBox.textContent = "";

    }


    /* ======================================
       10. FORM VALIDATION
       ====================================== */

    function clearValidation() {

        form.querySelectorAll("[aria-invalid]").forEach(
            element => {

                element.removeAttribute("aria-invalid");

            }
        );

    }


    function validationError(element, messageKey) {

        element.setAttribute(
            "aria-invalid",
            "true"
        );

        showStatus(messageKey, "error");

        element.focus();

        return false;

    }


    function validateForm() {

        clearValidation();

        const name = nameInput.value.trim();

        const email = emailInput.value.trim();

        const category = categoryInput.value;

        const subject = subjectInput.value.trim();

        const message = messageInput.value.trim();

        const allowedCategories = [

            "Scholarship Assistance",

            "Incorrect Scholarship Information",

            "Technical Issue",

            "Feedback and Suggestions",

            "Collaboration",

            "General Enquiry"

        ];


        if (name.length < 2 || name.length > 80) {

            return validationError(
                nameInput,
                "invalidName"
            );

        }


        if (
            !email ||
            email.length > 254 ||
            !emailInput.validity.valid
        ) {

            return validationError(
                emailInput,
                "invalidEmail"
            );

        }


        if (!allowedCategories.includes(category)) {

            return validationError(
                categoryInput,
                "invalidCategory"
            );

        }


        if (
            subject.length < 5 ||
            subject.length > 120
        ) {

            return validationError(
                subjectInput,
                "invalidSubject"
            );

        }


        if (
            message.length < 10 ||
            message.length > MAX_MESSAGE_LENGTH
        ) {

            return validationError(
                messageInput,
                "invalidMessage"
            );

        }


        if (!consentInput.checked) {

            return validationError(
                consentInput,
                "invalidConsent"
            );

        }

        return true;

    }


    /* ======================================
       11. SUBMIT BUTTON STATE
       ====================================== */

    function updateSubmitButton() {

        submitButton.disabled =
            isSubmitting || !isConfigured();

        resetButton.disabled = isSubmitting;

        submitButton.textContent = isSubmitting
            ? getMessage("sending")
            : getMessage("send");

        form.setAttribute(
            "aria-busy",
            String(isSubmitting)
        );

    }


    /* ======================================
       12. ACTUAL FORM SUBMISSION
       ====================================== */

    async function handleSubmit(event) {

        event.preventDefault();

        if (isSubmitting) {

            return;

        }

        hideStatus();


        if (!isConfigured()) {

            showStatus(
                "configuration",
                "error"
            );

            return;

        }


        if (!validateForm()) {

            return;

        }


        // Collect validated form data.

        const formData = new FormData(form);

        formData.set(
            "name",
            nameInput.value.trim()
        );

        formData.set(
            "email",
            emailInput.value.trim()
        );

        formData.set(
            "subject",
            subjectInput.value.trim()
        );

        formData.set(
            "message",
            messageInput.value.trim()
        );


        // Additional information.

        formData.set(
            "source",
            "ScholarBridge Contact Page"
        );

        formData.set(
            "language",
            getLanguage()
        );


        isSubmitting = true;

        updateSubmitButton();


        // Prevent indefinite waiting.

        const controller = new AbortController();

        const timeout = setTimeout(
            () => controller.abort(),
            20000
        );


        try {

            const response = await fetch(

                FORM_ENDPOINT,

                {

                    method: "POST",

                    body: formData,

                    headers: {

                        "Accept": "application/json"

                    },

                    signal: controller.signal

                }

            );


            const result = await response.json().catch(
                () => null
            );


            if (
                response.ok &&
                result &&
                result.ok === true
            ) {

                form.reset();

                clearValidation();

                updateCharacterCount();

                showStatus(
                    "success",
                    "success"
                );

                console.log(
                    "Contact submission accepted."
                );

            } else if (response.status === 429) {

                showStatus(
                    "rateLimit",
                    "error"
                );

            } else {

                showStatus(
                    "failure",
                    "error"
                );

                console.warn(
                    "Contact submission failed:",
                    response.status
                );

            }

        } catch (error) {

            showStatus(
                "networkError",
                "error"
            );

            console.warn(
                "Contact submission could not be confirmed."
            );

        } finally {

            clearTimeout(timeout);

            isSubmitting = false;

            updateSubmitButton();

        }

    }


    /* ======================================
       13. CATEGORY SHORTCUTS
       ====================================== */

    function initializeCategoryButtons() {

        const buttons = document.querySelectorAll(
            "[data-category-select]"
        );

        buttons.forEach(button => {

            button.addEventListener("click", function () {

                if (isSubmitting) {

                    return;

                }

                categoryInput.value =
                    button.dataset.categorySelect;

                categoryInput.removeAttribute(
                    "aria-invalid"
                );

                const reducedMotion =
                    document.documentElement.dataset
                        .reducedMotion === "true" ||

                    window.matchMedia(
                        "(prefers-reduced-motion: reduce)"
                    ).matches;

                categoryInput.scrollIntoView({

                    behavior: reducedMotion
                        ? "auto"
                        : "smooth",

                    block: "center"

                });

                categoryInput.focus({

                    preventScroll: true

                });

            });

        });

    }


    /* ======================================
       14. RESET FORM
       ====================================== */

    function handleReset(event) {

        if (
            isSubmitting &&
            event.isTrusted
        ) {

            event.preventDefault();

            return;

        }

        clearValidation();

        hideStatus();

        requestAnimationFrame(function () {

            updateCharacterCount();

            if (!isConfigured()) {

                showStatus(
                    "configuration",
                    "info"
                );

            } else if (!currentStatusKey) {

                showStatus(
                    "cleared",
                    "info"
                );

            }

        });

    }


    /* ======================================
       15. FOOTER YEAR
       ====================================== */

    function updateYear() {

        const year = document.getElementById("year");

        if (year) {

            year.textContent =
                new Date().getFullYear();

        }

    }


    /* ======================================
       16. INITIALIZATION
       ====================================== */

    function initialize() {

        updateYear();

        // Custom validation provides bilingual messages.

        form.noValidate = true;

        form.addEventListener(
            "submit",
            handleSubmit
        );

        form.addEventListener(
            "reset",
            handleReset
        );

        messageInput.addEventListener(
            "input",
            updateCharacterCount
        );


        form.querySelectorAll(
            "input, select, textarea"
        ).forEach(element => {

            element.addEventListener(
                "input",
                function () {

                    element.removeAttribute(
                        "aria-invalid"
                    );

                }
            );

        });


        initializeCategoryButtons();

        applyTranslations();

        updateSubmitButton();


        if (isConfigured()) {

            form.action = FORM_ENDPOINT;

        } else {

            showStatus(
                "configuration",
                "info"
            );

        }


        document.addEventListener(
            "scholarbridge:language-changed",
            applyTranslations
        );


        const languageObserver = new MutationObserver(
            applyTranslations
        );

        languageObserver.observe(

            document.documentElement,

            {

                attributes: true,

                attributeFilter: ["lang"]

            }

        );


        const missingTranslations = [

            ...translatedElements.map(
                element => element.dataset.contactKey
            ),

            ...placeholderElements.map(
                element => element.dataset.contactPlaceholder
            )

        ].filter(key => !kannada[key]);


        console.log(
            "ScholarBridge Contact page loaded successfully!"
        );

        console.log(
            "Formspree configured:",
            isConfigured()
        );

        console.log(
            "Missing contact translations:",
            missingTranslations.length
        );

    }


    /* ======================================
       17. PUBLIC CONTACT FUNCTIONS
       ====================================== */

    window.ScholarContact = {

        isConfigured: isConfigured,

        refreshLanguage: applyTranslations,

        getTranslationCount: function () {

            return Object.keys(kannada).length;

        }

    };


    /* ======================================
       18. START CONTACT ENGINE
       ====================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();

    }

})();
