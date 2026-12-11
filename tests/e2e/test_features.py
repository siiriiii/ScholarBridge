import re

from playwright.sync_api import expect


# ==========================================
# HELPER: FILL STUDENT PROFILE
# ==========================================

def fill_student_profile(page):

    profile = {
        "education": "Undergraduate",
        "course": "Engineering",
        "institution": "Government",
        "admission": "KCET",
        "state": "Karnataka",
        "category": "General",
        "gender": "Female"
    }

    for field, value in profile.items():

        locator = page.locator(f"#{field}")

        expect(locator).to_be_visible()

        locator.select_option(
            value=value,
            timeout=5000
        )

    page.locator("#studyYear").select_option(index=1)

    page.locator("#marks").fill("85")
    page.locator("#percentile").fill("90")
    page.locator("#income").fill("200000")

# ==========================================
# TEST 1: ELIGIBILITY FORM
# ==========================================

def test_eligibility_form(open_page):

    page = open_page("checker.html")

    expect(
        page.locator("#eligibilityForm")
    ).to_be_visible()


# ==========================================
# TEST 2: VALID STUDENT PROFILE
# ==========================================

def test_valid_student_profile(open_page):

    page = open_page("checker.html")

    fill_student_profile(page)

    assert page.locator(
        "#eligibilityForm"
    ).evaluate(
        "form => form.checkValidity()"
    )


# ==========================================
# TEST 3: SCHOLARSHIP MATCHING
# ==========================================

def test_scholarship_matching(open_page):

    page = open_page("checker.html")

    fill_student_profile(page)

    page.locator(
        '#eligibilityForm button[type="submit"]'
    ).click()

    expect(
        page.locator("#results")
    ).to_be_visible(timeout=15000)

    response = page.request.get(
        "/data/scholarships.json"
    )

    assert response.ok

    database = response.json()

    counts = []

    for field in [
        "potentialCount",
        "reviewCount",
        "mismatchCount"
    ]:

        value = page.locator(
            f"#{field}"
        ).inner_text().strip()

        counts.append(int(value))

    assert sum(counts) == len(database)

    response.dispose()


# ==========================================
# TEST 4: INVALID MARKS
# ==========================================

def test_invalid_marks(open_page):

    page = open_page("checker.html")

    page.locator("#marks").fill("150")

    assert not page.locator(
        "#marks"
    ).evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 5: NEGATIVE INCOME
# ==========================================

def test_negative_income(open_page):

    page = open_page("checker.html")

    page.locator("#income").fill("-5000")

    assert not page.locator(
        "#income"
    ).evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 6: SCHOLARSHIP DATABASE LOADING
# ==========================================

def test_scholarship_database_loading(open_page):

    page = open_page("scholarships.html")

    expect(
        page.locator(".explorer-card").first
    ).to_be_visible(timeout=15000)

    assert page.locator(
        ".explorer-card"
    ).count() > 0


# ==========================================
# TEST 7: SCHOLARSHIP SEARCH
# ==========================================

def test_scholarship_search(open_page):

    page = open_page("scholarships.html")

    expect(
        page.locator(".explorer-card").first
    ).to_be_visible(timeout=15000)

    page.locator("#searchInput").fill(
        "nonexistentscholarshipxyz123"
    )

    expect(
        page.locator(".explorer-card")
    ).to_have_count(0)


# ==========================================
# TEST 8: CLEAR SEARCH FILTERS
# ==========================================

def test_clear_filters(open_page):

    page = open_page("scholarships.html")

    expect(
        page.locator(".explorer-card").first
    ).to_be_visible(timeout=15000)

    original_count = page.locator(
        ".explorer-card"
    ).count()

    page.locator("#searchInput").fill(
        "nonexistentscholarshipxyz123"
    )

    expect(
        page.locator(".explorer-card")
    ).to_have_count(0)

    page.locator("#clearFilters").click()

    expect(
        page.locator("#searchInput")
    ).to_have_value("")

    expect(
        page.locator(".explorer-card")
    ).to_have_count(original_count)


# ==========================================
# TEST 9: KARNATAKA FILTER
# ==========================================

def test_karnataka_filter(open_page):

    page = open_page("scholarships.html")

    expect(
        page.locator(".explorer-card").first
    ).to_be_visible(timeout=15000)

    original_count = page.locator(
        ".explorer-card"
    ).count()

    page.locator("#stateFilter").select_option(
        label="Karnataka"
    )

    expect(
        page.locator(".explorer-card").first
    ).to_be_visible()

    filtered_count = page.locator(
        ".explorer-card"
    ).count()

    assert 0 < filtered_count <= original_count


# ==========================================
# TEST 10: BOOKMARK SYSTEM
# ==========================================

def test_bookmark_system(open_page):

    page = open_page("scholarships.html")

    page.wait_for_function(
        "() => typeof window.ScholarBookmarks === 'object'"
    )

    bookmark = page.locator(
        "[data-bookmark-id]"
    ).first

    expect(bookmark).to_be_visible(timeout=15000)

    scholarship_id = bookmark.get_attribute(
        "data-bookmark-id"
    )

    bookmark.click()

    assert page.evaluate(
        "(id) => ScholarBookmarks.isSaved(id)",
        scholarship_id
    )


# ==========================================
# TEST 11: BOOKMARK PERSISTENCE
# ==========================================

def test_bookmark_persistence(open_page):

    page = open_page("scholarships.html")

    bookmark = page.locator(
        "[data-bookmark-id]"
    ).first

    expect(bookmark).to_be_visible(timeout=15000)

    scholarship_id = bookmark.get_attribute(
        "data-bookmark-id"
    )

    bookmark.click()

    page.reload(wait_until="load")

    page.wait_for_function(
        "() => typeof window.ScholarBookmarks === 'object'"
    )

    assert page.evaluate(
        "(id) => ScholarBookmarks.isSaved(id)",
        scholarship_id
    )


# ==========================================
# TEST 12: REMOVE BOOKMARK
# ==========================================

def test_remove_bookmark(open_page):

    page = open_page("scholarships.html")

    bookmark = page.locator(
        "[data-bookmark-id]"
    ).first

    expect(bookmark).to_be_visible(timeout=15000)

    scholarship_id = bookmark.get_attribute(
        "data-bookmark-id"
    )

    bookmark.click()
    bookmark.click()

    assert not page.evaluate(
        "(id) => ScholarBookmarks.isSaved(id)",
        scholarship_id
    )


# ==========================================
# TEST 13: SCHOLARSHIP COMPARISON
# ==========================================

def test_scholarship_comparison(open_page):

    page = open_page("scholarships.html")

    buttons = page.locator(
        "[data-compare-id]"
    )

    expect(buttons.first).to_be_visible(
        timeout=15000
    )

    assert buttons.count() >= 2

    buttons.nth(0).click()
    buttons.nth(1).click()

    selected = page.evaluate(
        "() => ScholarCompare.getSelectedIds()"
    )

    assert len(selected) == 2


# ==========================================
# TEST 14: DOCUMENT CHECKLIST
# ==========================================

# ==========================================
# TEST 14: DOCUMENT CHECKLIST
# ==========================================

def test_document_checklist(open_page):

    # Open scholarship explorer
    page = open_page("scholarships.html")

    bookmark = page.locator(
        "[data-bookmark-id]"
    ).first

    expect(bookmark).to_be_visible(
        timeout=15000
    )

    # Identify the scholarship
    scholarship_id = bookmark.get_attribute(
        "data-bookmark-id"
    )

    # Load scholarship database
    response = page.request.get(
        "/data/scholarships.json"
    )

    assert response.ok

    database = response.json()

    response.dispose()

    scholarship = next(
        (
            item for item in database
            if item["id"] == scholarship_id
        ),
        None
    )

    assert scholarship is not None

    # Read stored document requirements
    documents = [
        item
        for item in scholarship.get("documents", [])
        if isinstance(item, str) and item.strip()
    ]

    # Save scholarship
    bookmark.click()

    assert page.evaluate(
        "(id) => ScholarBookmarks.isSaved(id)",
        scholarship_id
    )

    # Open document checklist
    page = open_page("documents.html")

    # Wait for database and checklist generation
    expect(
        page.locator("#scholarshipSource")
    ).to_contain_text(
        "Checklist generated from",
        timeout=15000
    )

    # ======================================
    # SCENARIO 1: DOCUMENTS ARE AVAILABLE
    # ======================================

    if documents:

        checkbox = page.locator(
            '#documentList input[data-document-id]'
        ).first

        expect(checkbox).to_be_visible(
            timeout=15000
        )

        document_id = checkbox.get_attribute(
            "data-document-id"
        )

        assert document_id

        # Mark document as ready
        checkbox.check()

        expect(checkbox).to_be_checked()

        # Reload and verify persistence
        page.reload(wait_until="load")

        expect(
            page.locator("#scholarshipSource")
        ).to_contain_text(
            "Checklist generated from",
            timeout=15000
        )

        checkbox = page.locator(
            '#documentList input[data-document-id]'
        ).first

        expect(checkbox).to_be_checked(
            timeout=15000
        )

        assert checkbox.get_attribute(
            "data-document-id"
        ) == document_id

    # ======================================
    # SCENARIO 2: DOCUMENTS ARE NOT AVAILABLE
    # ======================================

    else:

        expect(
            page.locator("#documentList")
        ).to_contain_text(
            "No Stored Document Requirements",
            timeout=15000
        )

        expect(
            page.locator("#documentList")
        ).to_contain_text(
            "Check the official portals"
        )

        expect(
            page.locator(
                '#documentList input[type="checkbox"]'
            )
        ).to_have_count(0)

        expect(
            page.locator("#totalDocuments")
        ).to_have_text("0")

        expect(
            page.locator("#readyDocuments")
        ).to_have_text("0")

        expect(
            page.locator("#pendingDocuments")
        ).to_have_text("0")

        expect(
            page.locator("#progressPercentage")
        ).to_have_text("0%")

        # Verify correct empty state after reload
        page.reload(wait_until="load")

        expect(
            page.locator("#documentList")
        ).to_contain_text(
            "No Stored Document Requirements",
            timeout=15000
        )

# ==========================================
# TEST 15: APPLICATION GUIDANCE
# ==========================================

def test_application_guidance(open_page):

    page = open_page("guide.html")

    task = page.locator(
        'input[data-guide-task]'
    ).first

    expect(task).to_be_visible()

    task.check()

    expect(task).to_be_checked()

    page.reload(wait_until="load")

    expect(
        page.locator(
            'input[data-guide-task]'
        ).first
    ).to_be_checked()


# ==========================================
# TEST 16: DARK MODE
# ==========================================

def test_dark_mode(open_page):

    page = open_page("index.html")

    page.wait_for_function(
        "() => typeof window.ScholarTheme === 'object'"
    )

    page.evaluate(
        "() => ScholarTheme.setTheme('dark')"
    )

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-theme", "dark"
    )


# ==========================================
# TEST 17: LIGHT MODE
# ==========================================

def test_light_mode(open_page):

    page = open_page("index.html")

    page.wait_for_function(
        "() => typeof window.ScholarTheme === 'object'"
    )

    page.evaluate(
        "() => ScholarTheme.setTheme('light')"
    )

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-theme", "light"
    )


# ==========================================
# TEST 18: THEME PERSISTENCE
# ==========================================

def test_theme_persistence(open_page):

    page = open_page("index.html")

    page.wait_for_function(
        "() => typeof window.ScholarTheme === 'object'"
    )

    page.evaluate(
        "() => ScholarTheme.setTheme('dark')"
    )

    page.reload(wait_until="load")

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-theme", "dark"
    )


# ==========================================
# TEST 19: KANNADA LANGUAGE
# ==========================================

def test_kannada_language(open_page):

    page = open_page("index.html")

    button = page.locator(
        '[data-language="kn"]'
    )

    expect(button).to_be_visible()

    button.click()

    expect(
        page.locator("html")
    ).to_have_attribute(
        "lang", re.compile(r"^kn")
    )


# ==========================================
# TEST 20: ENGLISH LANGUAGE
# ==========================================

def test_english_language(open_page):

    page = open_page("index.html")

    page.locator(
        '[data-language="kn"]'
    ).click()

    page.locator(
        '[data-language="en"]'
    ).click()

    expect(
        page.locator("html")
    ).to_have_attribute(
        "lang", re.compile(r"^en")
    )


# ==========================================
# TEST 21: ACCESSIBILITY FONT SIZE
# ==========================================

def test_accessibility_font_size(open_page):

    page = open_page("index.html")

    page.wait_for_function(
        "() => typeof window.ScholarAccessibility === 'object'"
    )

    page.evaluate(
        """
        () => ScholarAccessibility.setFontSize(
            'extra-large'
        )
        """
    )

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-font-size", "extra-large"
    )


# ==========================================
# TEST 22: HIGH CONTRAST
# ==========================================

def test_high_contrast(open_page):

    page = open_page("index.html")

    page.wait_for_function(
        "() => typeof window.ScholarAccessibility === 'object'"
    )

    page.evaluate(
        "() => ScholarAccessibility.setHighContrast(true)"
    )

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-high-contrast", "true"
    )


# ==========================================
# TEST 23: CSV REPORT DOWNLOAD
# ==========================================

def test_csv_report_download(open_page):

    page = open_page("checker.html")

    fill_student_profile(page)

    page.locator(
        '#eligibilityForm button[type="submit"]'
    ).click()

    expect(
        page.locator("#results")
    ).to_be_visible(timeout=15000)

    button = page.locator("#downloadCSV")

    expect(button).to_be_visible()

    with page.expect_download(
        timeout=15000
    ) as download_info:

        button.click()

    download = download_info.value

    assert download.suggested_filename.lower().endswith(
        ".csv"
    )

    assert download.failure() is None