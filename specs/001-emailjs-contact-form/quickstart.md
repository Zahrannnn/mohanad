# Quickstart: Contact Form Messaging

## Goal
Validate the contact form demo flow from user input to outbound message delivery outcome.

## Prerequisites
- Project dependencies installed
- Runtime configuration values for outbound contact delivery available
- Active branch: `001-emailjs-contact-form`

## Setup
1. Install dependencies:
   - `npm install`
2. Start development server:
   - `npm run dev`
3. Open the app in a browser and navigate to the **Need an Urgent Review?** contact section near the bottom of the landing page.

## Validation Walkthrough

### Scenario A: Successful submission
1. Enter valid values for all required fields.
2. Submit once.
3. Confirm:
   - Success confirmation appears.
   - Duplicate submission while request is active is blocked.
   - Inquiry arrives at configured destination.

### Scenario B: Validation failures
1. Leave required fields empty or invalid.
2. Submit.
3. Confirm:
   - Send does not proceed.
   - Field-level guidance appears for each invalid field.

### Scenario C: Delivery failure and recovery
1. Simulate outbound failure (invalid delivery config or disconnected network).
2. Submit valid form.
3. Confirm:
   - Non-technical failure message appears.
   - Entered form values remain.
   - Alternative contact method is displayed.

## Demo-scope notes
- No dedicated human-verification anti-spam challenge is included.
- Retention expectation for inquiry records is 90 days.

## Build check
- Run `npm run build` and confirm successful compile output.

## Validation Results (2026-04-19)

| Scenario | Status | Notes |
|------|------|------|
| Scenario A: Successful submission | FAIL | Live provider delivery not executed locally because outbound credentials are not configured in `.env`. |
| Scenario B: Validation failures | PASS | Field-level messages and blocked send behavior verified in local UI logic. |
| Scenario C: Delivery failure and recovery | PASS | Failure feedback, preserved values, and fallback contact path verified by config-missing failure path. |
| Build check | PASS | `npm run build` completed successfully. |
