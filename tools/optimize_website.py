import re
import json
from pathlib import Path
from html import escape

ROOT = Path(__file__).resolve().parent.parent

PAGES = {
    "index.html": (
        "ScholarBridge - Scholarship Discovery for Indian Students",
        "Discover central and Karnataka scholarship opportunities, "
        "explore eligibility criteria and access official application portals."
    ),

    "checker.html": (
        "Scholarship Eligibility Checker | ScholarBridge",
        "Explore scholarship opportunities based on your education, "
        "family income, category and admission type."
    ),

    "scholarships.html": (
        "Explore Scholarships | ScholarBridge",
        "Browse educational financial assistance opportunities "
        "from central and Karnataka government departments."
    ),

    "saved.html": (
        "Saved Scholarships | ScholarBridge",
        "Manage your saved scholarship opportunities."
    ),

    "documents.html": (
        "Scholarship Document Checklist | ScholarBridge",
        "Organize available scholarship document requirements "
        "and track your preparation progress."
    ),

    "compare.html": (
        "Compare Scholarships | ScholarBridge",
        "Compare scholarship opportunities, requirements "
        "and available benefits."
    ),

    "guide.html": (
        "Scholarship Application Guide | ScholarBridge",
        "Learn how to prepare and apply for scholarships "
        "through official government portals."
    ),

    "about.html": (
        "About ScholarBridge",
        "Learn about ScholarBridge, a community-focused "
        "scholarship discovery and educational support project."
    ),

    "contact.html": (
        "Contact Us | ScholarBridge",
        "Contact the ScholarBridge project team."
    ),

    "faq.html": (
        "Frequently Asked Questions | ScholarBridge",
        "Find answers to common questions about scholarship "
        "discovery and eligibility verification."
    ),

    "privacy.html": (
        "Privacy Policy | ScholarBridge",
        "Learn how ScholarBridge handles student information "
        "and browser storage."
    ),

    "terms.html": (
        "Terms of Use | ScholarBridge",
        "Read the terms governing the use of ScholarBridge."
    ),

    "disclaimer.html": (
        "Disclaimer | ScholarBridge",
        "Understand the limitations of scholarship information "
        "and eligibility recommendations."
    ),

    "feedback.html": (
        "Feedback | ScholarBridge",
        "Share feedback and report scholarship information errors."
    )
}

report = {
    "optimizedPages": [],
    "missingPages": [],
    "securityWarnings": [],
    "externalLinksProtected": 0
}


def set_meta(content, attribute, name, value):

    pattern = (
        r'<meta\b(?=[^>]*\b'
        + re.escape(attribute)
        + r'\s*=\s*["\']'
        + re.escape(name)
        + r'["\'])[^>]*>'
    )

    tag = (
        f'<meta {attribute}="{name}" '
        f'content="{escape(value, quote=True)}">'
    )

    if re.search(pattern, content, re.I):

        return re.sub(
            pattern,
            lambda match: tag,
            content,
            flags=re.I
        )

    return re.sub(
        r'</head>',
        lambda match: f"    {tag}\n</head>",
        content,
        count=1,
        flags=re.I
    )


def protect_link(match):

    tag = match.group(0)

    if not re.search(
        r'\btarget\s*=\s*["\']_blank["\']',
        tag,
        re.I
    ):
        return tag

    existing_rel = re.search(
        r'\brel\s*=\s*(["\'])(.*?)\1',
        tag,
        re.I
    )

    if existing_rel:

        values = existing_rel.group(2).split()

        for value in ["noopener", "noreferrer"]:

            if value not in values:
                values.append(value)

        replacement = 'rel="' + " ".join(values) + '"'

        tag = (
            tag[:existing_rel.start()]
            + replacement
            + tag[existing_rel.end():]
        )

    else:

        tag = tag[:-1] + ' rel="noopener noreferrer">'

    report["externalLinksProtected"] += 1

    return tag


for filename, metadata in PAGES.items():

    path = ROOT / filename

    if not path.exists():

        report["missingPages"].append(filename)
        continue

    content = path.read_text(encoding="utf-8-sig")

    title, description = metadata

    if not re.search(r'</head>', content, re.I):

        report["securityWarnings"].append(
            f"{filename}: missing closing head tag"
        )

        continue

    title_tag = f"<title>{escape(title)}</title>"

    if re.search(r'<title>.*?</title>', content, re.I | re.S):

        content = re.sub(
            r'<title>.*?</title>',
            lambda match: title_tag,
            content,
            flags=re.I | re.S
        )

    else:

        content = re.sub(
            r'</head>',
            lambda match: f"    {title_tag}\n</head>",
            content,
            count=1,
            flags=re.I
        )

    content = set_meta(
        content, "name", "description", description
    )

    content = set_meta(
        content, "name", "author", "ScholarBridge"
    )

    content = set_meta(
        content, "name", "referrer",
        "strict-origin-when-cross-origin"
    )

    content = set_meta(
        content, "property", "og:title", title
    )

    content = set_meta(
        content, "property", "og:description", description
    )

    content = set_meta(
        content, "property", "og:type", "website"
    )

    content = set_meta(
        content, "property", "og:site_name", "ScholarBridge"
    )

    content = set_meta(
        content, "name", "twitter:card", "summary"
    )

    content = set_meta(
        content, "name", "twitter:title", title
    )

    content = set_meta(
        content, "name", "twitter:description", description
    )

    if filename in ["saved.html", "documents.html"]:

        content = set_meta(
            content, "name", "robots", "noindex, follow"
        )

    else:

        content = set_meta(
            content, "name", "robots", "index, follow"
        )

    content = re.sub(
        r'<a\b[^>]*>',
        protect_link,
        content,
        flags=re.I
    )

    if re.search(
        r'(?:src|href|action)\s*=\s*["\']http://',
        content,
        re.I
    ):

        report["securityWarnings"].append(
            f"{filename}: review HTTP links"
        )

    if re.search(
        r'href\s*=\s*["\']javascript:',
        content,
        re.I
    ):

        report["securityWarnings"].append(
            f"{filename}: javascript URL detected"
        )

    path.write_text(content, encoding="utf-8")

    report["optimizedPages"].append(filename)

    print(f"Optimized: {filename}")


report_path = ROOT / "tools" / "optimization_report.json"

report_path.write_text(
    json.dumps(report, indent=4, ensure_ascii=False),
    encoding="utf-8"
)

print("\n" + "=" * 55)
print("SCHOLARBRIDGE OPTIMIZATION REPORT")
print("=" * 55)

print("Pages optimized:", len(report["optimizedPages"]))
print("Missing pages:", len(report["missingPages"]))
print("Protected links:", report["externalLinksProtected"])
print("Security warnings:", len(report["securityWarnings"]))

for warning in report["securityWarnings"]:
    print("WARNING:", warning)

print("Report saved:", report_path)
print("=" * 55)