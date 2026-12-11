from playwright.sync_api import expect


# ==========================================
# HELPER: PREVENT EXTERNAL SUBMISSIONS
# ==========================================

def protect_forms(page):

    def handle_route(route):

        if route.request.method in (
            "POST", "PUT", "PATCH", "DELETE"
        ):
            route.abort()
        else:
            route.continue_()

    page.route("**/*", handle_route)


# ==========================================
# TEST 1: CONTACT FORM AVAILABILITY
# ==========================================

def test_contact_form(open_page):

    page = open_page("contact.html")

    protect_forms(page)

    form = page.locator("main form").first

    expect(form).to_be_visible()


# ==========================================
# TEST 2: REQUIRED CONTACT FIELDS
# ==========================================

def test_contact_required_fields(open_page):

    page = open_page("contact.html")

    fields = page.locator(
        "main form [required]"
    )

    assert fields.count() > 0, (
        "No required contact fields found"
    )


# ==========================================
# TEST 3: INVALID CONTACT EMAIL
# ==========================================

def test_contact_invalid_email(open_page):

    page = open_page("contact.html")

    email = page.locator(
        'main form input[type="email"]'
    ).first

    expect(email).to_be_visible()

    email.fill("invalid-email")

    assert not email.evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 4: VALID CONTACT EMAIL
# ==========================================

def test_contact_valid_email(open_page):

    page = open_page("contact.html")

    email = page.locator(
        'main form input[type="email"]'
    ).first

    email.fill("student@example.com")

    assert email.evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 5: EMPTY CONTACT FORM
# ==========================================

def test_empty_contact_form(open_page):

    page = open_page("contact.html")

    protect_forms(page)

    form = page.locator("main form").first

    expect(form).to_be_visible()

    assert not form.evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 6: FEEDBACK FORM AVAILABILITY
# ==========================================

def test_feedback_form(open_page):

    page = open_page("feedback.html")

    protect_forms(page)

    expect(
        page.locator("main form").first
    ).to_be_visible()


# ==========================================
# TEST 7: REQUIRED FEEDBACK FIELDS
# ==========================================

def test_feedback_required_fields(open_page):

    page = open_page("feedback.html")

    fields = page.locator(
        "main form [required]"
    )

    assert fields.count() > 0, (
        "No required feedback fields found"
    )


# ==========================================
# TEST 8: INVALID FEEDBACK EMAIL
# ==========================================

def test_feedback_invalid_email(open_page):

    page = open_page("feedback.html")

    email = page.locator(
        'main form input[type="email"]'
    ).first

    expect(email).to_be_visible()

    email.fill("wrong-email")

    assert not email.evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 9: FEEDBACK CONSENT
# ==========================================

def test_feedback_consent(open_page):

    page = open_page("feedback.html")

    consent = page.locator(
        'main form input[type="checkbox"][required]'
    ).first

    expect(consent).to_be_visible()

    expect(consent).not_to_be_checked()

    consent.check()

    expect(consent).to_be_checked()

    consent.uncheck()

    expect(consent).not_to_be_checked()


# ==========================================
# TEST 10: CONSENT VALIDATION
# ==========================================

def test_feedback_consent_validation(open_page):

    page = open_page("feedback.html")

    consent = page.locator(
        'main form input[type="checkbox"][required]'
    ).first

    consent.uncheck()

    assert not consent.evaluate(
        "element => element.checkValidity()"
    )

    consent.check()

    assert consent.evaluate(
        "element => element.checkValidity()"
    )


# ==========================================
# TEST 11: FEEDBACK RESET
# ==========================================

def test_feedback_reset(open_page):

    page = open_page("feedback.html")

    protect_forms(page)

    email = page.locator(
        'main form input[type="email"]'
    ).first

    email.fill("student@example.com")

    reset_button = page.get_by_role(
        "button",
        name="Reset Form",
        exact=False
    )

    expect(reset_button).to_be_visible()

    page.on(
        "dialog",
        lambda dialog: dialog.accept()
    )

    reset_button.click()

    expect(email).to_have_value("")


# ==========================================
# TEST 12: FAQ CONTENT
# ==========================================

def test_faq_content(open_page):

    page = open_page("faq.html")

    main = page.locator("main").first

    expect(main).to_be_visible()

    content = main.inner_text().strip()

    assert len(content) > 100, (
        "FAQ page has insufficient content"
    )

    assert "scholarship" in content.lower()


# ==========================================
# TEST 13: PRIVACY POLICY
# ==========================================

def test_privacy_policy(open_page):

    page = open_page("privacy.html")

    main = page.locator("main").first

    expect(main).to_be_visible()

    content = main.inner_text().strip()

    assert len(content) > 100

    assert "privacy" in content.lower()


# ==========================================
# TEST 14: DISCLAIMER
# ==========================================

def test_disclaimer(open_page):

    page = open_page("disclaimer.html")

    main = page.locator("main").first

    expect(main).to_be_visible()

    content = main.inner_text().strip()

    assert len(content) > 100

    assert "scholarship" in content.lower()