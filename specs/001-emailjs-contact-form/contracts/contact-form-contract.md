# Contract: Contact Form Submission

## Purpose
Define the public interface contract for submitting a contact inquiry from the website UI to the outbound delivery integration.

## Submission payload

| Field | Type | Required | Rules |
|------|------|----------|-------|
| fullName | string | Yes | Trimmed, non-empty |
| email | string | Yes | Valid email format |
| subject | string | Yes | Length within configured min/max |
| message | string | Yes | Length within configured min/max |
| submittedAt | datetime string | Yes | Generated at submit time |

## Response contract (UI-facing)

### Success response
| Field | Type | Description |
|------|------|-------------|
| status | string | `success` |
| message | string | Human-readable confirmation text |
| inquiryReference | string | Tracking identifier for this inquiry |

### Failure response
| Field | Type | Description |
|------|------|-------------|
| status | string | `failure` |
| message | string | Non-technical retry guidance |
| retryAllowed | boolean | Whether retry action should be enabled |
| fallbackContact | string | Alternate contact channel shown to user |

## Validation contract
- Submission is rejected when any required field fails validation.
- Rejected submissions return field-level guidance keyed by field name.
- No outbound delivery attempt is made for invalid payloads.
- Full name, subject, and message are trimmed before validation.
- Subject length is enforced to 3-120 characters.
- Message length is enforced to 10-2000 characters.

## Behavioral constraints
- While a submission is in progress, additional submit actions are blocked.
- On delivery failure, prior user-entered values remain available for retry.
- The flow is demo-scoped and does not include dedicated anti-spam challenge screens.
- On successful submission, a success confirmation and inquiry reference are displayed.
- Users can reset the form after successful submission using a dedicated action.
