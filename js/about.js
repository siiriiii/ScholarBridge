
/* ==========================================
   SCHOLARBRIDGE - ABOUT PAGE ENGINE
   ========================================== */

(function () {

    "use strict";

    // Kannada translation dictionary

    const kannada = {

        heroTag:
            "ಅಡೆತಡೆಗಳಿಲ್ಲದ ಶಿಕ್ಷಣ",

        heroTitle:
            "ವಿದ್ಯಾರ್ಥಿಗಳನ್ನು ಅವಕಾಶಗಳೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುವುದು",

        heroDescription:
            "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿಯನ್ನು ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೂ ಸುಲಭವಾಗಿ ಲಭ್ಯವಾಗುವಂತೆ ಮಾಡುವುದು.",

        checkEligibility:
            "ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",

        exploreScholarships:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",

        ourStory:
            "ನಮ್ಮ ಪರಿಚಯ",

        whoTitle:
            "ನಾವು ಯಾರು?",

        whoDescription1:
            "ScholarBridge ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಆರ್ಥಿಕ ನೆರವಿನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುವ ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಆಧಾರಿತ ಶೈಕ್ಷಣಿಕ ಯೋಜನೆಯಾಗಿದೆ.",

        whoDescription2:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ, ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ, ದಾಖಲೆಗಳ ಸಿದ್ಧತೆ ಮತ್ತು ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನವನ್ನು ನಮ್ಮ ವೇದಿಕೆಯು ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ ಒದಗಿಸುತ್ತದೆ.",

        whoDescription3:
            "ಕರ್ನಾಟಕಕ್ಕೆ ವಿಶೇಷ ಆದ್ಯತೆ ನೀಡುವುದರ ಜೊತೆಗೆ ಭಾರತದಾದ್ಯಂತ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಮತ್ತು ಸುಲಭವಾಗಿ ಬಳಸಬಹುದಾದ ಡಿಜಿಟಲ್ ವೇದಿಕೆಯನ್ನು ಒದಗಿಸುವುದು ನಮ್ಮ ಗುರಿಯಾಗಿದೆ.",

        educationForAll:
            "ಎಲ್ಲರಿಗೂ ಶಿಕ್ಷಣ",

        visualDescription:
            "ಆರ್ಥಿಕ ಹಿನ್ನೆಲೆ ಯಾವುದೇ ಆಗಿದ್ದರೂ ಶಿಕ್ಷಣದ ಅವಕಾಶಗಳು ಎಲ್ಲರಿಗೂ ಲಭ್ಯವಾಗಬೇಕು.",

        freeAccess:
            "ಉಚಿತ ಪ್ರವೇಶ",

        onlineAccess:
            "ಆನ್‌ಲೈನ್ ಪ್ರವೇಶ",

        zero:
            "ಶೂನ್ಯ",

        registrationFees:
            "ನೋಂದಣಿ ಶುಲ್ಕ",

        languages:
            "ಬೆಂಬಲಿತ ಭಾಷೆಗಳು",

        ourPurpose:
            "ನಮ್ಮ ಉದ್ದೇಶ",

        missionVision:
            "ಧ್ಯೇಯ ಮತ್ತು ದೃಷ್ಟಿಕೋನ",

        missionTitle:
            "ನಮ್ಮ ಧ್ಯೇಯ",

        missionDescription:
            "ಉಚಿತ ಮತ್ತು ಸುಲಭವಾಗಿ ಬಳಸಬಹುದಾದ ವೇದಿಕೆಯ ಮೂಲಕ ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿಯನ್ನು ಸರಳಗೊಳಿಸಿ, ಶೈಕ್ಷಣಿಕ ಆರ್ಥಿಕ ನೆರವಿನ ಬಗ್ಗೆ ಸೂಕ್ತ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಹಾಯ ಮಾಡುವುದು.",

        visionTitle:
            "ನಮ್ಮ ದೃಷ್ಟಿಕೋನ",

        visionDescription:
            "ಆರ್ಥಿಕ, ಭೌಗೋಳಿಕ ಅಥವಾ ಸಾಮಾಜಿಕ ಹಿನ್ನೆಲೆಯನ್ನು ಲೆಕ್ಕಿಸದೆ ಪ್ರತಿಯೊಬ್ಬ ವಿದ್ಯಾರ್ಥಿಗೂ ಸಮಾನ ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳು ದೊರೆಯುವ ಭವಿಷ್ಯಕ್ಕೆ ಕೊಡುಗೆ ನೀಡುವುದು.",

        whyScholarBridge:
            "ScholarBridge ಏಕೆ?",

        problemSolution:
            "ಸಮಸ್ಯೆಗಳು ಮತ್ತು ಪರಿಹಾರಗಳು",

        problemIntro:
            "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿಯು ವಿವಿಧ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಹರಡಿರುವುದರಿಂದ ಸೂಕ್ತ ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಹುಡುಕುವುದು ಕಷ್ಟವಾಗಬಹುದು.",

        challenges:
            "ವಿದ್ಯಾರ್ಥಿಗಳು ಎದುರಿಸುವ ಸವಾಲುಗಳು",

        problem1:
            "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿ ವಿವಿಧ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಹರಡಿದೆ.",

        problem2:
            "ಸಂಕೀರ್ಣ ಅರ್ಹತಾ ನಿಯಮಗಳು.",

        problem3:
            "ಪ್ರಮುಖ ಅರ್ಜಿ ಗಡುವುಗಳನ್ನು ತಪ್ಪಿಸಿಕೊಳ್ಳುವುದು.",

        problem4:
            "ಅಗತ್ಯ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಅರಿವಿನ ಕೊರತೆ.",

        problem5:
            "ಭಾಷೆ ಮತ್ತು ಪ್ರವೇಶಸಾಧ್ಯತೆಯ ಅಡೆತಡೆಗಳು.",

        problem6:
            "ತಪ್ಪು ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾಹಿತಿ.",

        ourSolution:
            "ನಮ್ಮ ಪರಿಹಾರ",

        solution1:
            "ಒಂದೇ ವೇದಿಕೆಯಲ್ಲಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ.",

        solution2:
            "ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ.",

        solution3:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ಉಳಿಸುವಿಕೆ ಮತ್ತು ಹೋಲಿಕೆ.",

        solution4:
            "ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ.",

        solution5:
            "ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕನ್ನಡ ಭಾಷಾ ಬೆಂಬಲ.",

        solution6:
            "ಅಧಿಕೃತ ಅರ್ಜಿ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಮಾರ್ಗದರ್ಶನ.",

        whatWeOffer:
            "ನಾವು ಒದಗಿಸುವ ಸೇವೆಗಳು",

        platformFeatures:
            "ವೇದಿಕೆಯ ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು",

        feature1Title:
            "ಅರ್ಹತಾ ಪರಿಶೀಲನೆ",

        feature1Description:
            "ಶೈಕ್ಷಣಿಕ, ಆರ್ಥಿಕ ಮತ್ತು ವೈಯಕ್ತಿಕ ಅರ್ಹತಾ ಮಾನದಂಡಗಳ ಆಧಾರದ ಮೇಲೆ ಸಂಭಾವ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ.",

        tryChecker:
            "ಅರ್ಹತಾ ಪರಿಶೀಲನೆ ಬಳಸಿ",

        feature2Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ",

        feature2Description:
            "ಶಿಕ್ಷಣ, ವರ್ಗ, ಸ್ಥಳ ಮತ್ತು ಇತರ ಅವಶ್ಯಕತೆಗಳ ಆಧಾರದ ಮೇಲೆ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ವಿಂಗಡಿಸಿ.",

        feature3Title:
            "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು",

        feature3Description:
            "ಸೂಕ್ತ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಉಳಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದಾಗ ಮತ್ತೆ ವೀಕ್ಷಿಸಿ.",

        viewSaved:
            "ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ವೀಕ್ಷಿಸಿ",

        feature4Title:
            "ದಾಖಲೆಗಳ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",

        feature4Description:
            "ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ ಮತ್ತು ಪ್ರಗತಿಯನ್ನು ಪರಿಶೀಲಿಸಿ.",

        viewChecklist:
            "ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ವೀಕ್ಷಿಸಿ",

        feature5Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳ ಹೋಲಿಕೆ",

        feature5Description:
            "ಅರ್ಹತೆ ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಮೂರು ವಿದ್ಯಾರ್ಥಿವೇತನಗಳವರೆಗೆ ಹೋಲಿಸಿ.",

        compareScholarships:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹೋಲಿಸಿ",

        feature6Title:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ",

        feature6Description:
            "ಅರ್ಜಿ ಪ್ರಕ್ರಿಯೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ಅಧಿಕೃತ SSP ಹಾಗೂ NSP ಪೋರ್ಟಲ್‌ಗಳನ್ನು ಬಳಸಲು ಸಿದ್ಧರಾಗಿ.",

        readGuide:
            "ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಓದಿ",

        simpleProcess:
            "ಸರಳ ಪ್ರಕ್ರಿಯೆ",

        howWorks:
            "ScholarBridge ಹೇಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ?",

        step1Title:
            "ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ",

        step1Description:
            "ಅಗತ್ಯ ಶೈಕ್ಷಣಿಕ ಮತ್ತು ಆರ್ಥಿಕ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ.",

        step2Title:
            "ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ",

        step2Description:
            "ಸಂಭಾವ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಮತ್ತು ಅರ್ಹತಾ ಷರತ್ತುಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.",

        step3Title:
            "ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ",

        step3Description:
            "ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಉಳಿಸಿ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಿ.",

        step4Title:
            "ಅಧಿಕೃತವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",

        step4Description:
            "ಅರ್ಹತೆಯನ್ನು ದೃಢಪಡಿಸಿ ಮತ್ತು ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.",

        socialImpact:
            "ಸಾಮಾಜಿಕ ಪರಿಣಾಮ",

        sdgTitle:
            "ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ ಗುರಿಗಳು",

        sdgIntro:
            "ScholarBridge ವಿಶ್ವಸಂಸ್ಥೆಯ ಕೆಳಗಿನ ಸುಸ್ಥಿರ ಅಭಿವೃದ್ಧಿ ಗುರಿಗಳಿಗೆ ಕೊಡುಗೆ ನೀಡುವ ಉದ್ದೇಶ ಹೊಂದಿದೆ.",

        sdg4Title:
            "ಗುಣಮಟ್ಟದ ಶಿಕ್ಷಣ",

        sdg4Description:
            "ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆರ್ಥಿಕ ನೆರವಿನ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುವ ಮೂಲಕ ಕೈಗೆಟುಕುವ ಶಿಕ್ಷಣದ ಪ್ರವೇಶವನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",

        sdg10Title:
            "ಅಸಮಾನತೆಗಳ ಕಡಿತ",

        sdg10Description:
            "ಆರ್ಥಿಕವಾಗಿ ಮತ್ತು ಸಾಮಾಜಿಕವಾಗಿ ಹಿಂದುಳಿದ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಮಾನ ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳನ್ನು ಉತ್ತೇಜಿಸುತ್ತದೆ.",

        sdg1Title:
            "ಬಡತನ ನಿರ್ಮೂಲನೆ",

        sdg1Description:
            "ಶೈಕ್ಷಣಿಕ ವೆಚ್ಚಗಳನ್ನು ಕಡಿಮೆ ಮಾಡಲು ನೆರವಾಗಬಹುದಾದ ಆರ್ಥಿಕ ಸಹಾಯದ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಲು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",

        learnMore:
            "ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ",

        sdgNote:
            "ಈ ಗುರಿಗಳು ಯೋಜನೆಯ ಉದ್ದೇಶಿತ ಸಾಮಾಜಿಕ ಪರಿಣಾಮವನ್ನು ಸೂಚಿಸುತ್ತವೆ. ಇವು ಸ್ವತಂತ್ರವಾಗಿ ಅಳೆಯಲಾದ ಫಲಿತಾಂಶಗಳಲ್ಲ.",

        ourCommitment:
            "ನಮ್ಮ ಬದ್ಧತೆ",

        trustTitle:
            "ಗೌಪ್ಯತೆ, ಪ್ರವೇಶಸಾಧ್ಯತೆ ಮತ್ತು ಪಾರದರ್ಶಕತೆ",

        privacyTitle:
            "ವಿದ್ಯಾರ್ಥಿಗಳ ಗೌಪ್ಯತೆ",

        privacyDescription:
            "ಅರ್ಹತಾ ಪರಿಶೀಲನೆಗೆ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ವಿವರಗಳು ಅಥವಾ ದಾಖಲೆಗಳ ಅಪ್‌ಲೋಡ್ ಅಗತ್ಯವಿಲ್ಲ. ಉಳಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನದ ಆಯ್ಕೆಗಳು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹವಾಗುತ್ತವೆ.",

        accessTitle:
            "ಡಿಜಿಟಲ್ ಪ್ರವೇಶಸಾಧ್ಯತೆ",

        accessDescription:
            "ವಿವಿಧ ಪರದೆಗಳಿಗೆ ಹೊಂದಿಕೊಳ್ಳುವ ವಿನ್ಯಾಸ, ಅಕ್ಷರಗಳ ಗಾತ್ರ ಬದಲಾವಣೆ, ಹೆಚ್ಚಿನ ಬಣ್ಣ ವ್ಯತ್ಯಾಸ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಹಾಗೂ ಕನ್ನಡ ಭಾಷಾ ಬೆಂಬಲವು ಪ್ರವೇಶಸಾಧ್ಯತೆಯನ್ನು ಸುಧಾರಿಸುತ್ತದೆ.",

        transparencyTitle:
            "ಪಾರದರ್ಶಕ ಮಾಹಿತಿ",

        transparencyDescription:
            "ವಿದ್ಯಾರ್ಥಿಗಳು ಸೂಕ್ತ ನಿರ್ಧಾರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಲು ವಿದ್ಯಾರ್ಥಿವೇತನದ ಪರಿಶೀಲನಾ ಸ್ಥಿತಿ ಮತ್ತು ಅರ್ಹತಾ ಮಿತಿಗಳನ್ನು ತಿಳಿಸಲಾಗುತ್ತದೆ.",

        lookingAhead:
            "ಮುಂದಿನ ಹೆಜ್ಜೆಗಳು",

        futureTitle:
            "ಭವಿಷ್ಯದ ಅಭಿವೃದ್ಧಿ",

        future1Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಡೇಟಾಬೇಸ್ ವಿಸ್ತರಣೆ",

        future1Description:
            "ಭಾರತದಾದ್ಯಂತ ಹೆಚ್ಚಿನ ಅಧಿಕೃತವಾಗಿ ಪರಿಶೀಲಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಸೇರಿಸುವುದು.",

        future2Title:
            "ಸುಧಾರಿತ ಅರ್ಹತಾ ಪರಿಶೀಲನೆ",

        future2Description:
            "ನವೀಕರಿಸಿದ ಯೋಜನೆಗಳ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಬಳಸಿಕೊಂಡು ಹೊಂದಾಣಿಕೆಯನ್ನು ಸುಧಾರಿಸುವುದು.",

        future3Title:
            "ವಿದ್ಯಾರ್ಥಿವೇತನ ಗಡುವಿನ ಸೂಚನೆಗಳು",

        future3Description:
            "ಪರಿಶೀಲಿಸಿದ ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಗಡುವುಗಳಿಗೆ ಜ್ಞಾಪನೆಗಳನ್ನು ಒದಗಿಸುವ ಸಾಧ್ಯತೆಯನ್ನು ಅನ್ವೇಷಿಸುವುದು.",

        future4Title:
            "ಹೆಚ್ಚುವರಿ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳು",

        future4Description:
            "ಅನುವಾದವನ್ನು ಸುಧಾರಿಸುವುದು ಮತ್ತು ಪ್ರಾದೇಶಿಕ ಭಾಷಾ ಬೆಂಬಲವನ್ನು ವಿಸ್ತರಿಸುವುದು.",

        importantNotice:
            "ಪ್ರಮುಖ ಮಾಹಿತಿ",

        disclaimer1:
            "ScholarBridge ಒಂದು ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಯೋಜನೆಯಾಗಿದೆ. ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ ಅಲ್ಲ.",

        disclaimer2:
            "ವಿದ್ಯಾರ್ಥಿವೇತನದ ಮಾಹಿತಿ ಅಪೂರ್ಣ ಅಥವಾ ಹಳೆಯದಾಗಿರಬಹುದು. ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕವಾಗಿದ್ದು ಅನುಮೋದನೆಯ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ. ವಿದ್ಯಾರ್ಥಿಗಳು ಪ್ರಸ್ತುತ ನಿಯಮಗಳು, ಗಡುವುಗಳು ಮತ್ತು ಪ್ರಯೋಜನಗಳನ್ನು ಅಧಿಕೃತ ಮೂಲಗಳಿಂದ ಪರಿಶೀಲಿಸಬೇಕು.",

        disclaimer3:
            "ScholarBridge ವಿದ್ಯಾರ್ಥಿವೇತನ ಅರ್ಜಿ ಶುಲ್ಕವನ್ನು ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ, ವಿದ್ಯಾರ್ಥಿಗಳ ಪರವಾಗಿ ಅರ್ಜಿಗಳನ್ನು ಸಲ್ಲಿಸುವುದಿಲ್ಲ ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹಣವನ್ನು ವಿತರಿಸುವುದಿಲ್ಲ.",

        ctaTitle:
            "ನಿಮ್ಮ ಭವಿಷ್ಯ ಇಲ್ಲಿಂದ ಆರಂಭವಾಗುತ್ತದೆ",

        ctaDescription:
            "ಶೈಕ್ಷಣಿಕ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕುವತ್ತ ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡಿ.",

        footerText:
            "ಸ್ವತಂತ್ರ ಶೈಕ್ಷಣಿಕ ಮಾರ್ಗದರ್ಶನ ಉಪಕ್ರಮ."

    };


    // Store original English content

    const elements = Array.from(
        document.querySelectorAll("[data-about-key]")
    );

    const originalEnglish = new WeakMap();

    elements.forEach(element => {

        originalEnglish.set(
            element,
            element.textContent.trim().replace(/\s+/g, " ")
        );

        // Prevent duplicate translation by language.js

        element.setAttribute("data-no-translate", "");

    });


    // Get the current website language

    function getCurrentLanguage() {

        if (
            window.ScholarLanguage &&
            typeof window.ScholarLanguage.getLanguage === "function"
        ) {
            return window.ScholarLanguage.getLanguage();
        }

        return document.documentElement.lang === "kn"
            ? "kn"
            : "en";

    }


    // Translate the About page

    function applyTranslations() {

        const language = getCurrentLanguage();

        elements.forEach(element => {

            const key = element.dataset.aboutKey;

            const original = originalEnglish.get(element);

            const translated = language === "kn"
                ? kannada[key] || original
                : original;

            if (element.textContent !== translated) {
                element.textContent = translated;
            }

        });

        document.title = language === "kn"
            ? "ನಮ್ಮ ಬಗ್ಗೆ | ScholarBridge"
            : "About Us | ScholarBridge";

    }


    // Automatically update the footer year

    function updateYear() {

        const year = document.getElementById("year");

        if (year) {
            year.textContent = new Date().getFullYear();
        }

    }


    // Initialize the About page

    function initialize() {

        updateYear();

        applyTranslations();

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


        // Check for missing translations

        const missingKeys = elements

            .map(element => element.dataset.aboutKey)

            .filter(key => !kannada[key]);

        if (missingKeys.length > 0) {

            console.warn(
                "Missing About page translations:",
                [...new Set(missingKeys)]
            );

        }

        console.log(
            "ScholarBridge About page loaded successfully!"
        );

        console.log(
            "About page translation keys:",
            Object.keys(kannada).length
        );

        console.log(
            "Missing translation keys:",
            missingKeys.length
        );

    }


    // Public About page functions

    window.ScholarAbout = {

        refresh: applyTranslations,

        getTranslationCount: function () {
            return Object.keys(kannada).length;
        }

    };


    // Start after the document is ready

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initialize
        );

    } else {

        initialize();

    }

})();
