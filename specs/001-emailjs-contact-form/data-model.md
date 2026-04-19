# Data Model: Contact Form Messaging

## 1. Contact Inquiry

### Purpose
Represents one visitor-submitted inquiry sent from the website contact form.

### Fields
- `inquiryId`: Unique inquiry identifier.
- `fullName`: Visitor-provided name (required, trimmed, non-empty).
- `email`: Visitor email address (required, valid format).
- `subject`: Inquiry subject text (required, bounded length).
- `message`: Inquiry body text (required, bounded length).
- `createdAt`: Timestamp when inquiry was submitted.
- `retentionExpiresAt`: Timestamp at which inquiry must be removed (createdAt + 90 days).
- `deliveryStatus`: Delivery lifecycle status (`pending`, `sent`, `failed`).
- `lastErrorMessage`: User-safe failure reason text when status is `failed`.

### Validation rules
- Name, subject, and message reject whitespace-only values.
- Email must match allowed email format rules.
- Subject and message must respect configured min/max lengths.

### State transitions
- `pending` → `sent` when outbound send succeeds.
- `pending` → `failed` when outbound send fails.
- `failed` → `pending` on retry attempt.
- Record removed after retention expiry.

## 2. Validation Result

### Purpose
Captures the outcome of field validation before send attempt.

### Fields
- `isValid`: Overall form validity.
- `fieldErrors`: Mapping of field key to user-facing guidance.
- `validatedAt`: Timestamp of validation run.

## 3. Delivery Attempt

### Purpose
Tracks each send attempt for one inquiry.

### Fields
- `attemptId`: Unique attempt identifier.
- `inquiryId`: Reference to Contact Inquiry.
- `attemptedAt`: Timestamp for the attempt.
- `outcome`: `success` or `failure`.
- `retryEligible`: Boolean indicating if user can retry.

### Relationship summary
- One `Contact Inquiry` can have one or more `Delivery Attempt` entries.
- One `Validation Result` corresponds to one submission action.
