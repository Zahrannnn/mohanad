# Tasks: Contact Form Messaging

**Input**: Design documents from `/specs/001-emailjs-contact-form/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: No explicit TDD/test-first request in the feature spec; this task list focuses on implementation plus manual validation via quickstart scenarios.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Single project paths are used: `src/` and `tests/` at repository root
- Feature artifacts live in `specs/001-emailjs-contact-form/`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and contact feature scaffolding

- [ ] T001 Create contact feature directories and index exports in `src/features/contact/` and `src/features/contact/index.ts`
- [X] T002 Add outbound email dependency and ensure scripts remain valid in `package.json`
- [X] T003 [P] Add required contact delivery environment variable placeholders in `.env.example`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core contact-form building blocks required before user story implementation

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Define core contact domain types in `src/features/contact/types.ts`
- [ ] T005 [P] Add contact field constraints and constants in `src/features/contact/config.ts`
- [ ] T006 [P] Implement outbound delivery adapter wrapper in `src/features/contact/lib/sendInquiry.ts`
- [ ] T007 Implement shared form state and submission control hook in `src/features/contact/hooks/useContactForm.ts`
- [ ] T008 Add fallback clinic contact configuration in `src/features/contact/fallbackContact.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Submit a Contact Inquiry (Priority: P1) 🎯 MVP

**Goal**: Allow visitors to submit valid inquiries and receive success confirmation

**Independent Test**: Complete and submit form with valid values; confirm success feedback and message delivery to configured clinic inbox

### Implementation for User Story 1

- [ ] T009 [P] [US1] Create contact form field markup component in `src/features/contact/components/ContactFormFields.tsx`
- [ ] T010 [P] [US1] Create contact form action/footer component in `src/features/contact/components/ContactFormActions.tsx`
- [ ] T011 [US1] Implement composed contact form container in `src/features/contact/components/ContactForm.tsx`
- [ ] T012 [US1] Integrate contact form section into landing page in `src/App.tsx`
- [ ] T013 [US1] Implement success confirmation state and reset behavior in `src/features/contact/components/ContactForm.tsx`
- [ ] T014 [US1] Add contact form layout and success-state styles in `src/App.css`

**Checkpoint**: User Story 1 should be fully functional and independently demoable

---

## Phase 4: User Story 2 - Prevent Invalid Submissions (Priority: P2)

**Goal**: Prevent invalid submissions and provide clear field-level correction guidance

**Independent Test**: Submit with empty/invalid values and verify field-level errors appear while send is blocked

### Implementation for User Story 2

- [ ] T015 [P] [US2] Implement required/format validation logic in `src/features/contact/validation/validators.ts`
- [ ] T016 [P] [US2] Define user-facing validation messages in `src/features/contact/validation/messages.ts`
- [ ] T017 [US2] Wire validation lifecycle into form hook in `src/features/contact/hooks/useContactForm.ts`
- [ ] T018 [US2] Render field-level validation feedback in `src/features/contact/components/ContactFormFields.tsx`
- [ ] T019 [US2] Enforce subject/message min-max and whitespace rules in `src/features/contact/validation/validators.ts`

**Checkpoint**: User Stories 1 and 2 should both work independently

---

## Phase 5: User Story 3 - Recover Gracefully from Delivery Failure (Priority: P3)

**Goal**: Provide non-technical failure guidance, retry path, and fallback contact channel

**Independent Test**: Simulate delivery failure and confirm form values are preserved, retry is possible, and alternative contact appears

### Implementation for User Story 3

- [ ] T020 [P] [US3] Implement provider-error to user-message mapping in `src/features/contact/lib/mapDeliveryError.ts`
- [ ] T021 [US3] Preserve form values and retry eligibility on failed sends in `src/features/contact/hooks/useContactForm.ts`
- [ ] T022 [US3] Show fallback contact details on failure state in `src/features/contact/components/ContactForm.tsx`
- [ ] T023 [US3] Enforce duplicate-submit lock during pending sends in `src/features/contact/hooks/useContactForm.ts`
- [ ] T024 [US3] Add failure and retry UI states in `src/App.css`

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final consistency, documentation alignment, and release confidence

- [ ] T025 [P] Align contract details with final implemented behavior in `specs/001-emailjs-contact-form/contracts/contact-form-contract.md`
- [ ] T026 Update quickstart with final UI path and manual validation notes in `specs/001-emailjs-contact-form/quickstart.md`
- [ ] T027 Validate all quickstart scenarios and record pass/fail outcomes in `specs/001-emailjs-contact-form/quickstart.md`
- [ ] T028 Run build verification and resolve final issues in `src/App.tsx`, `src/App.css`, and `src/features/contact/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies, start immediately
- **Phase 2 (Foundational)**: Depends on Phase 1, blocks all user stories
- **Phase 3+ (User Stories)**: Depend on Phase 2 completion
- **Phase 6 (Polish)**: Depends on completion of all targeted user stories

### User Story Dependencies

- **US1 (P1)**: Starts after Foundational; MVP baseline
- **US2 (P2)**: Starts after Foundational; depends functionally on US1 form shell integration
- **US3 (P3)**: Starts after Foundational; depends functionally on US1 submit flow and hooks

### Within Each User Story

- Build UI/model primitives first
- Wire hook/service behaviors second
- Apply states and integration updates last
- Validate story independently at checkpoint before progressing

### Parallel Opportunities

- Setup: `T003` can run in parallel with `T001`/`T002`
- Foundational: `T005` and `T006` can run in parallel after `T004`
- US1: `T009` and `T010` can run in parallel
- US2: `T015` and `T016` can run in parallel
- US3: `T020` can run in parallel before hook/UI wiring tasks
- Polish: `T025` can run in parallel with implementation verification tasks

---

## Parallel Example: User Story 1

```bash
# Parallel UI component work for US1
Task: "Create contact form field markup component in src/features/contact/components/ContactFormFields.tsx"
Task: "Create contact form action/footer component in src/features/contact/components/ContactFormActions.tsx"
```

## Parallel Example: User Story 2

```bash
# Parallel validation assets for US2
Task: "Implement required/format validation logic in src/features/contact/validation/validators.ts"
Task: "Define user-facing validation messages in src/features/contact/validation/messages.ts"
```

## Parallel Example: User Story 3

```bash
# Parallel failure-handling primitive work for US3
Task: "Implement provider-error to user-message mapping in src/features/contact/lib/mapDeliveryError.ts"
Task: "Add failure and retry UI states in src/App.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1 and Phase 2
2. Complete Phase 3 (US1)
3. Validate independent test criteria for US1
4. Demo MVP submission flow

### Incremental Delivery

1. Foundation complete
2. Deliver US1 and validate
3. Deliver US2 and validate
4. Deliver US3 and validate
5. Execute polish tasks for final confidence

### Parallel Team Strategy

1. Team completes Setup + Foundational together
2. After Foundational:
   - Developer A: US1 tasks
   - Developer B: US2 tasks
   - Developer C: US3 tasks
3. Merge after each story-level checkpoint validation

---

## Notes

- [P] tasks modify different files and can run in parallel safely
- [US#] labels map directly to prioritized stories from spec.md
- Each story includes an explicit independent test criterion
- Task list is demo-scoped and avoids production anti-spam hardening work
- Commit after each logical task group to keep change sets reviewable
