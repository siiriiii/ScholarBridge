import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"

PAGES = [
    "index.html",
    "checker.html",
    "scholarships.html",
    "saved.html",
    "documents.html",
    "compare.html",
    "guide.html",
    "about.html",
    "contact.html",
    "faq.html",
    "privacy.html",
    "terms.html",
    "disclaimer.html",
    "feedback.html",
    "robots.txt"
]

FOLDERS = ["assets", "css", "js"]

DATA_FILES = [
    "scholarships.json",
    "translations.json"
]

# Validate required files
for filename in PAGES:
    if not (ROOT / filename).is_file():
        raise FileNotFoundError(filename)

for folder in FOLDERS:
    if not (ROOT / folder).is_dir():
        raise FileNotFoundError(folder)

for filename in DATA_FILES:
    if not (ROOT / "data" / filename).is_file():
        raise FileNotFoundError(filename)

# Create clean deployment folder
if DIST.exists():
    shutil.rmtree(DIST)

DIST.mkdir()

# Copy website pages
for filename in PAGES:
    shutil.copy2(ROOT / filename, DIST / filename)
    print("Copied:", filename)

# Copy public website assets
for folder in FOLDERS:
    shutil.copytree(
        ROOT / folder,
        DIST / folder,
        ignore=shutil.ignore_patterns(
            "*.bak",
            "*.backup",
            "*.log",
            ".env*",
            "*.pem",
            "*.key",
            "__pycache__"
        )
    )
    print("Copied folder:", folder)

# Copy required public data
(DIST / "data").mkdir()

for filename in DATA_FILES:
    shutil.copy2(
        ROOT / "data" / filename,
        DIST / "data" / filename
    )

# Basic security headers
headers = """
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Robots-Tag: noindex, nofollow
"""

(DIST / "_headers").write_text(
    headers.strip() + "\n",
    encoding="utf-8"
)

print("\n" + "=" * 50)
print("SCHOLARBRIDGE BUILD SUCCESSFUL")
print("=" * 50)
print("Deployment folder:", DIST)
print("Total files:", sum(
    1 for item in DIST.rglob("*") if item.is_file()
))
print("=" * 50)