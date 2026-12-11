import pytest

from playwright.sync_api import expect


BASE_URL = "http://127.0.0.1:5500"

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

SCREEN_SIZES = [
    (320, 640),
    (360, 800),
    (390, 844),
    (430, 932),
    (768, 1024),
    (1024, 768),
    (1366, 768),
    (1920, 1080)
]


# ==========================================
# HELPER: CHECK HORIZONTAL OVERFLOW
# ==========================================

def check_overflow(page):

    dimensions = page.evaluate(
        """
        () => ({
            viewport: document.documentElement.clientWidth,
            content: document.documentElement.scrollWidth
        })
        """
    )

    assert dimensions["content"] <= dimensions["viewport"] + 1, (
        f"Horizontal overflow detected. "
        f"Viewport: {dimensions['viewport']}px, "
        f"Content: {dimensions['content']}px"
    )


# ==========================================
# TEST 1: ALL PAGES AT ALL SCREEN SIZES
# ==========================================

@pytest.mark.parametrize("filename", PAGES)
@pytest.mark.parametrize("width,height", SCREEN_SIZES)
def test_responsive_layout(
    page,
    filename,
    width,
    height
):

    page.set_viewport_size({
        "width": width,
        "height": height
    })

    response = page.goto(
        f"{BASE_URL}/{filename}",
        wait_until="load"
    )

    assert response is not None
    assert response.ok

    expect(
        page.locator("body")
    ).to_be_visible()

    page.wait_for_timeout(700)

    check_overflow(page)


# ==========================================
# TEST 2: MOBILE NAVIGATION
# ==========================================

@pytest.mark.parametrize(
    "width",
    [320, 360, 390, 430]
)
def test_mobile_navigation(page, width):

    page.set_viewport_size({
        "width": width,
        "height": 844
    })

    page.goto(
        f"{BASE_URL}/index.html",
        wait_until="load"
    )

    toggle = page.locator(
        "#scholarMobileToggle"
    )

    expect(toggle).to_be_visible()

    toggle.click()

    expect(toggle).to_have_attribute(
        "aria-expanded",
        "true"
    )

    toggle.click()

    expect(toggle).to_have_attribute(
        "aria-expanded",
        "false"
    )

    check_overflow(page)


# ==========================================
# TEST 3: MOBILE DARK MODE
# ==========================================

@pytest.mark.parametrize(
    "width",
    [320, 390]
)
def test_mobile_dark_mode(page, width):

    page.set_viewport_size({
        "width": width,
        "height": 844
    })

    page.goto(
        f"{BASE_URL}/index.html",
        wait_until="load"
    )

    page.wait_for_function(
        "() => typeof window.ScholarTheme === 'object'"
    )

    page.evaluate(
        "() => ScholarTheme.setTheme('dark')"
    )

    expect(
        page.locator("html")
    ).to_have_attribute(
        "data-theme",
        "dark"
    )

    check_overflow(page)


# ==========================================
# TEST 4: EXTRA LARGE FONT SIZE
# ==========================================

@pytest.mark.parametrize(
    "width",
    [320, 390]
)
def test_mobile_large_font(page, width):

    page.set_viewport_size({
        "width": width,
        "height": 844
    })

    page.goto(
        f"{BASE_URL}/index.html",
        wait_until="load"
    )

    page.wait_for_function(
        """
        () => typeof window.ScholarAccessibility
            === 'object'
        """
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
        "data-font-size",
        "extra-large"
    )

    check_overflow(page)