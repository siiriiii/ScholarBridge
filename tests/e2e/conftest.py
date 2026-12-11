import os
import pytest


BASE_URL = os.environ.get(
    "SCHOLARBRIDGE_URL",
    "http://127.0.0.1:5500"
).rstrip("/")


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


@pytest.fixture(scope="session")
def base_url():
    return BASE_URL


@pytest.fixture(scope="session")
def website_pages():
    return PAGES


@pytest.fixture(scope="session", autouse=True)
def check_server(playwright):

    request = playwright.request.new_context()

    try:
        response = request.get(
            f"{BASE_URL}/index.html",
            timeout=10000
        )

        if not response.ok:
            pytest.exit(
                f"Live Server returned HTTP {response.status}"
            )

    except Exception as error:
        pytest.exit(
            f"Cannot connect to {BASE_URL}. "
            f"Start Live Server first. Error: {error}"
        )

    finally:
        request.dispose()


@pytest.fixture(scope="session")
def browser_context_args(browser_context_args):

    return {
        **browser_context_args,
        "viewport": {
            "width": 1366,
            "height": 768
        },
        "locale": "en-IN",
        "timezone_id": "Asia/Kolkata",
        "accept_downloads": True,
        "color_scheme": "light"
    }


@pytest.fixture
def open_page(page, base_url):

    def navigate(filename):

        response = page.goto(
            f"{base_url}/{filename}",
            wait_until="load"
        )

        assert response is not None
        assert response.ok, f"Unable to load {filename}"

        return page

    return navigate