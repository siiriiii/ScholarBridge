import pytest

from urllib.parse import urlparse, urldefrag
from playwright.sync_api import expect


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
    "feedback.html"
]


# ==========================================
# TEST 1: PAGE AVAILABILITY
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_page_availability(page, base_url, filename):

    response = page.goto(
        f"{base_url}/{filename}",
        wait_until="load"
    )

    assert response is not None
    assert response.status == 200
    assert page.title().strip()

    expect(page.locator("body")).to_be_visible()


# ==========================================
# TEST 2: JAVASCRIPT ERRORS
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_javascript_errors(page, base_url, filename):

    errors = []

    page.on(
        "pageerror",
        lambda error: errors.append(str(error))
    )

    page.goto(
        f"{base_url}/{filename}",
        wait_until="load"
    )

    page.wait_for_timeout(1000)

    assert not errors, (
        f"JavaScript errors in {filename}: {errors}"
    )


# ==========================================
# TEST 3: MISSING RESOURCES
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_missing_resources(page, base_url, filename):

    failures = []

    def check_response(response):

        if (
            urlparse(response.url).netloc
            == urlparse(base_url).netloc
            and response.status >= 400
        ):
            failures.append(
                f"{response.status}: {response.url}"
            )

    def check_request(request):

        if (
            urlparse(request.url).netloc
            == urlparse(base_url).netloc
        ):
            failures.append(
                f"Failed request: {request.url}"
            )

    page.on("response", check_response)
    page.on("requestfailed", check_request)

    page.goto(
        f"{base_url}/{filename}",
        wait_until="load"
    )

    page.wait_for_timeout(1000)

    assert not failures, (
        f"Missing resources in {filename}: {failures}"
    )


# ==========================================
# TEST 4: BROKEN INTERNAL LINKS
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_internal_links(
    page,
    base_url,
    filename
):

    page.goto(
        f"{base_url}/{filename}",
        wait_until="load"
    )

    page.wait_for_timeout(500)

    links = page.locator("a[href]").evaluate_all(
        """
        elements => elements.map(
            element => element.href
        )
        """
    )

    broken_links = []
    checked_links = set()

    for link in links:

        parsed = urlparse(link)

        if parsed.scheme not in ("http", "https"):
            continue

        if parsed.netloc != urlparse(base_url).netloc:
            continue

        clean_url = urldefrag(link)[0]

        if clean_url in checked_links:
            continue

        checked_links.add(clean_url)

        try:

            response = page.request.get(
                clean_url,
                timeout=10000
            )

            if not response.ok:
                broken_links.append(
                    f"{response.status}: {clean_url}"
                )

            response.dispose()

        except Exception as error:

            broken_links.append(
                f"{clean_url}: {error}"
            )

    assert not broken_links, (
        f"Broken links in {filename}: {broken_links}"
    )


# ==========================================
# TEST 5: DUPLICATE HTML IDS
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_duplicate_ids(open_page, filename):

    page = open_page(filename)

    page.wait_for_timeout(500)

    duplicates = page.evaluate(
        """
        () => {
            const counts = {};

            document.querySelectorAll('[id]')
                .forEach(element => {
                    const id = element.id;

                    if (id) {
                        counts[id] =
                            (counts[id] || 0) + 1;
                    }
                });

            return Object.entries(counts)
                .filter(([id, count]) => count > 1)
                .map(([id, count]) => ({
                    id,
                    count
                }));
        }
        """
    )

    assert not duplicates, (
        f"Duplicate IDs in {filename}: {duplicates}"
    )


# ==========================================
# TEST 6: HEADER AND FOOTER
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_header_footer(open_page, filename):

    page = open_page(filename)

    header = page.locator(
        "header, .explorer-nav, .checker-nav"
    ).first

    footer = page.locator("footer").first

    expect(header).to_be_visible()

    expect(footer).to_be_visible()


# ==========================================
# TEST 7: LANGUAGE CONTROL
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_language_control(open_page, filename):

    page = open_page(filename)

    expect(
        page.locator("#scholarLanguageSwitcher")
    ).to_have_count(1)

    expect(
        page.locator('[data-language="en"]')
    ).to_be_visible()

    expect(
        page.locator('[data-language="kn"]')
    ).to_be_visible()


# ==========================================
# TEST 8: THEME CONTROL
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_theme_control(open_page, filename):

    page = open_page(filename)

    expect(
        page.locator("#scholarThemeSwitcher")
    ).to_have_count(1)

    expect(
        page.locator("#scholarThemeSwitcher")
    ).to_be_visible()

    assert page.evaluate(
        "() => typeof window.ScholarTheme"
    ) == "object"


# ==========================================
# TEST 9: ACCESSIBILITY CONTROL
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_accessibility_control(open_page, filename):

    page = open_page(filename)

    expect(
        page.locator("#scholarAccessibilityToggle")
    ).to_have_count(1)

    expect(
        page.locator("#scholarAccessibilityToggle")
    ).to_be_visible()

    assert page.evaluate(
        "() => typeof window.ScholarAccessibility"
    ) == "object"


# ==========================================
# TEST 10: FAVICON
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_favicon(open_page, filename):

    page = open_page(filename)

    favicon = page.locator(
        'link[rel~="icon"]'
    ).first

    expect(favicon).to_have_count(1)

    favicon_url = favicon.evaluate(
        "(element) => element.href"
    )

    response = page.request.get(favicon_url)

    assert response.ok, (
        f"Favicon missing in {filename}"
    )

    response.dispose()


# ==========================================
# TEST 11: INTERNAL ANCHOR LINKS
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
def test_anchor_links(open_page, filename):

    page = open_page(filename)

    broken_anchors = page.evaluate(
        """
        () => {
            const broken = [];

            document.querySelectorAll('a[href^="#"]')
                .forEach(link => {

                    const href =
                        link.getAttribute('href');

                    if (!href || href === '#') {
                        return;
                    }

                    let id;

                    try {
                        id = decodeURIComponent(
                            href.substring(1)
                        );
                    } catch {
                        broken.push(href);
                        return;
                    }

                    if (
                        !document.getElementById(id) &&
                        !document.getElementsByName(id).length
                    ) {
                        broken.push(href);
                    }
                });

            return broken;
        }
        """
    )

    assert not broken_anchors, (
        f"Broken anchors in {filename}: "
        f"{broken_anchors}"
    )