# Phase 0 Research: Contact Form Messaging

## Decision 1: Outbound delivery integration
- **Decision**: Use a client-side outbound email service integration for inquiry delivery.
- **Rationale**: The feature is explicitly demo-scoped and requires minimal setup while still proving end-to-end form submission behavior.
- **Alternatives considered**:
  - Build a custom backend mail relay: rejected for demo due to extra operational scope.
  - Persist locally only: rejected because it does not validate real message delivery flow.

## Decision 2: Input validation boundaries
- **Decision**: Enforce required fields, email format checks, and explicit min/max lengths on subject and message before submission.
- **Rationale**: This directly supports FR-002/003/004 and prevents unusable clinic inquiries.
- **Alternatives considered**:
  - Server-only validation: rejected because this project has no backend in scope.
  - Minimal validation (required only): rejected due to poor data quality risk.

## Decision 3: Failure handling behavior
- **Decision**: Keep entered values on failed send, show non-technical error feedback, and display alternate contact path.
- **Rationale**: Aligns with user story P3 and preserves user effort in high-stress contexts.
- **Alternatives considered**:
  - Clear form on any failure: rejected for poor user experience.
  - Expose raw provider errors: rejected as non-user-friendly.

## Decision 4: Retention policy handling
- **Decision**: Apply 90-day inquiry retention policy as the expected lifecycle for contact records in the destination channel.
- **Rationale**: Clarification outcome mandates a clear lifecycle and supports predictable handling.
- **Alternatives considered**:
  - 30 days: rejected as too short for follow-up windows.
  - 180+ days: rejected as unnecessary for demo and higher privacy exposure.

## Decision 5: Anti-spam scope
- **Decision**: Keep anti-spam controls at demo-minimum level with no dedicated human-verification challenge.
- **Rationale**: Explicit clarification prefers simplicity and low friction for demo execution.
- **Alternatives considered**:
  - Always-on challenge flow: rejected due to added friction and complexity.
  - Full bot-detection suite: rejected as out-of-scope for demo.
