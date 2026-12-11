import json
import math
import pytest

from pathlib import Path
from urllib.parse import urlparse


# ==========================================
# DATABASE LOCATION
# ==========================================

PROJECT_ROOT = Path(__file__).resolve().parents[2]

DATABASE_PATH = (
    PROJECT_ROOT / "data" / "scholarships.json"
)


# ==========================================
# DATABASE FIXTURE
# ==========================================

@pytest.fixture(scope="module")
def database():

    with open(
        DATABASE_PATH,
        "r",
        encoding="utf-8-sig"
    ) as file:

        return json.load(file)


# ==========================================
# HELPER: VALIDATE NUMERIC VALUES
# ==========================================

def valid_number(value):

    return (
        isinstance(value, (int, float))
        and not isinstance(value, bool)
        and math.isfinite(value)
    )


# ==========================================
# HELPER: VALIDATE URL
# ==========================================

def valid_url(value):

    if not isinstance(value, str):
        return False

    parsed = urlparse(value)

    return (
        parsed.scheme == "https"
        and bool(parsed.hostname)
    )


# ==========================================
# TEST 1: DATABASE FILE EXISTS
# ==========================================

def test_database_exists():

    assert DATABASE_PATH.is_file(), (
        f"Database not found: {DATABASE_PATH}"
    )


# ==========================================
# TEST 2: VALID JSON
# ==========================================

def test_valid_json():

    with open(
        DATABASE_PATH,
        "r",
        encoding="utf-8-sig"
    ) as file:

        data = json.load(file)

    assert data is not None


# ==========================================
# TEST 3: DATABASE STRUCTURE
# ==========================================

def test_database_structure(database):

    assert isinstance(database, list)

    assert len(database) > 0, (
        "Scholarship database is empty"
    )

    for scholarship in database:

        assert isinstance(scholarship, dict)


# ==========================================
# TEST 4: UNIQUE SCHOLARSHIP IDS
# ==========================================

def test_unique_scholarship_ids(database):

    ids = [
        scholarship.get("id")
        for scholarship in database
    ]

    assert all(
        isinstance(id, str) and id.strip()
        for id in ids
    ), "Missing or invalid scholarship ID"

    assert len(ids) == len(set(ids)), (
        "Duplicate scholarship IDs found"
    )


# ==========================================
# TEST 5: REQUIRED FIELDS
# ==========================================

def test_required_fields(database):

    required_fields = [
        "id",
        "name",
        "provider",
        "type",
        "category",
        "states",
        "education",
        "maximumIncome",
        "minimumMarks",
        "minimumPercentile",
        "description",
        "requirements",
        "documents",
        "officialUrl",
        "sourceUrl",
        "reviewStatus"
    ]

    for scholarship in database:

        missing = [
            field
            for field in required_fields
            if field not in scholarship
        ]

        assert not missing, (
            f"{scholarship.get('id')}: "
            f"Missing fields: {missing}"
        )


# ==========================================
# TEST 6: SCHOLARSHIP NAMES
# ==========================================

def test_scholarship_names(database):

    for scholarship in database:

        name = scholarship.get("name")

        assert isinstance(name, str)

        assert name.strip(), (
            f"Empty scholarship name: "
            f"{scholarship.get('id')}"
        )


# ==========================================
# TEST 7: PROVIDER INFORMATION
# ==========================================

def test_provider_information(database):

    for scholarship in database:

        provider = scholarship.get("provider")

        assert isinstance(provider, str)

        assert provider.strip(), (
            f"Missing provider: "
            f"{scholarship.get('id')}"
        )


# ==========================================
# TEST 8: INCOME LIMITS
# ==========================================

def test_income_limits(database):

    for scholarship in database:

        income = scholarship.get("maximumIncome")

        if income is not None:

            assert valid_number(income)

            assert income >= 0, (
                f"Invalid income limit: "
                f"{scholarship.get('id')}"
            )


# ==========================================
# TEST 9: MINIMUM MARKS
# ==========================================

def test_minimum_marks(database):

    for scholarship in database:

        marks = scholarship.get("minimumMarks")

        if marks is not None:

            assert valid_number(marks)

            assert 0 <= marks <= 100, (
                f"Invalid marks: "
                f"{scholarship.get('id')}"
            )


# ==========================================
# TEST 10: MINIMUM PERCENTILE
# ==========================================

def test_minimum_percentile(database):

    for scholarship in database:

        percentile = scholarship.get(
            "minimumPercentile"
        )

        if percentile is not None:

            assert valid_number(percentile)

            assert 0 <= percentile <= 100, (
                f"Invalid percentile: "
                f"{scholarship.get('id')}"
            )


# ==========================================
# TEST 11: OFFICIAL URL STRUCTURE
# ==========================================

def test_official_urls(database):

    for scholarship in database:

        url = scholarship.get("officialUrl")

        assert valid_url(url), (
            f"Invalid official URL: "
            f"{scholarship.get('id')} - {url}"
        )


# ==========================================
# TEST 12: REQUIRED DOCUMENTS
# ==========================================

def test_required_documents(database):

    for scholarship in database:

        documents = scholarship.get("documents")

        assert isinstance(documents, list), (
            f"Invalid document list: "
            f"{scholarship.get('id')}"
        )

        for document in documents:

            assert isinstance(document, str)

            assert document.strip()


# ==========================================
# TEST 13: ELIGIBILITY REQUIREMENTS
# ==========================================

def test_eligibility_requirements(database):

    for scholarship in database:

        requirements = scholarship.get(
            "requirements"
        )

        assert isinstance(requirements, list)

        for requirement in requirements:

            assert isinstance(requirement, str)

            assert requirement.strip()


# ==========================================
# TEST 14: STATE INFORMATION
# ==========================================

def test_state_information(database):

    for scholarship in database:

        states = scholarship.get("states")

        assert isinstance(states, list)

        assert len(states) > 0, (
            f"No state information: "
            f"{scholarship.get('id')}"
        )

        for state in states:

            assert isinstance(state, str)

            assert state.strip()


# ==========================================
# TEST 15: EDUCATION INFORMATION
# ==========================================

def test_education_information(database):

    for scholarship in database:

        education = scholarship.get("education")

        assert isinstance(education, list)

        assert len(education) > 0, (
            f"No education information: "
            f"{scholarship.get('id')}"
        )

        for level in education:

            assert isinstance(level, str)

            assert level.strip()


# ==========================================
# TEST 16: SOURCE URL STRUCTURE
# ==========================================

def test_source_urls(database):

    for scholarship in database:

        url = scholarship.get("sourceUrl")

        assert valid_url(url), (
            f"Invalid source URL: "
            f"{scholarship.get('id')} - {url}"
        )


# ==========================================
# TEST 17: VERIFICATION STATUS
# ==========================================

def test_verification_status(database):

    verified = []
    unverified = []

    for scholarship in database:

        status = scholarship.get("reviewStatus")

        assert isinstance(status, str)

        assert status.strip(), (
            f"Missing verification status: "
            f"{scholarship.get('id')}"
        )

        if status.strip().lower() == "verified":

            verified.append(scholarship)

        else:

            unverified.append(scholarship)

    print("\n")
    print("=" * 50)
    print("SCHOLARBRIDGE DATABASE SUMMARY")
    print("=" * 50)

    print(f"Total scholarships: {len(database)}")
    print(f"Marked verified: {len(verified)}")
    print(f"Requires verification: {len(unverified)}")

    print("=" * 50)

    if unverified:

        print("\nScholarships requiring verification:")

        for scholarship in unverified:

            print(
                f"{scholarship['id']} - "
                f"{scholarship['name']}"
            )

    assert (
        len(verified) + len(unverified)
        == len(database)
    )