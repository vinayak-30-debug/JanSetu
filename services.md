# Government Services — Product Specification

## 1. Purpose

Add a Government Services area to JanSetu alongside the existing welfare scheme discovery experience. It should help people find common central, state, and local government services, understand who can use them, prepare the required documents, and reach the correct official application channel or assisted service center.

Government services are distinct from welfare schemes: a service is an administrative task or public facility a resident can request (for example, applying for a certificate or renewing a license), while a scheme is a policy benefit with eligibility rules and entitlements. The interface should make both discoverable without conflating them.

## 2. Goals

- Let residents browse and search services relevant to their location and needs.
- Explain requirements and steps in plain language, with an assisted pathway for people who need support.
- Provide a reliable, current route to the official service portal, office, or service center.
- Help users prepare before they leave or begin an application, including document checklists and fees or timelines when verified.
- Reuse JanSetu's existing profile, localization, accessibility, and help patterns where appropriate.

### Out of scope for the initial release

- Submitting applications, payments, or appeals on a user's behalf.
- Claiming that an application has been filed or approved without an authoritative integration and confirmation.
- Collecting or storing government credentials, OTPs, or payment card details.
- Replacing official portals, legal advice, or decisions made by the responsible government department.

## 3. Users and primary journeys

### A. Find a service

1. User opens **Government Services** from the main navigation.
2. User searches by service name or everyday intent (for example, “I need proof of address”) or browses categories.
3. Results are filtered using the selected state/UT and, where relevant, district or locality.
4. User opens a service detail page, checks jurisdiction and requirements, then chooses an official online channel or an in-person/assisted option.

### B. Prepare an application

1. User opens a service and reviews eligibility, required documents, fees, expected processing time, and steps.
2. JanSetu compares the checklist with profile information only when the user has provided that information and consented to its use.
3. User marks documents as ready or missing; the checklist is saved only if the user chooses to save it.
4. User continues to the official application channel or views verified office/service-center details.

### C. Get assisted help

1. User enables Assisted Mode or requests help from a service detail page.
2. JanSetu presents short, numbered steps, familiar terms, and optional read-aloud guidance.
3. The user can print/share a preparation checklist or see an available assisted center, if verified location data exists.

## 4. Information architecture and UI requirements

- Add a distinct **Government Services** navigation entry, separate from scheme recommendations and claims.
- Landing page includes search, state/UT selector, optional district selector, category tiles, and recently viewed/saved services when available.
- Suggested initial categories: Identity & Certificates; Civil Registration; Land & Housing; Transport; Utilities; Health & Social Services; Education; Business & Employment; Local/Municipal Services.
- Search supports service names, aliases, and intent phrases. Results show service name, department/jurisdiction, availability (online, in person, or both), and the last verified date.
- Service detail pages use consistent sections: overview, who can apply, documents, fees, processing time, steps, official channels, in-person help, source and update date.
- Show jurisdiction prominently. A central service and a state-specific variant must not be presented as interchangeable.
- Offer filters for category, online availability, and jurisdiction. Show a useful empty state when no verified service matches the selected location.
- Preserve responsive layouts and keyboard navigation. Use readable contrast, screen-reader labels, clear focus indicators, and plain-language copy.
- In Assisted Mode, increase text and control size, reduce dense text, provide numbered action steps, and explain abbreviations.

## 5. Service record and content model

Each service record should support:

| Field | Requirement |
|---|---|
| `service_id` | Stable unique identifier |
| `name` | Official service name |
| `aliases` | Search terms and common-language descriptions |
| `summary` | Plain-language explanation of what the service provides |
| `category` | One of the service categories |
| `department` | Responsible department or authority |
| `jurisdiction` | Central, state/UT, district, or local; include applicable region identifiers |
| `eligibility` | Structured criteria where known, plus readable explanation |
| `required_documents` | Document names, accepted alternatives, and whether originals/copies are required when verified |
| `fees` | Amount, currency, conditions, or explicitly “not verified” |
| `processing_time` | Published range and any caveat; do not infer an estimate |
| `steps` | Ordered, plain-language application steps |
| `channels` | Official application URLs, office details, or authorized service-center options |
| `contact` | Official support details when available |
| `sources` | Source title, URL, publisher, and checked date |
| `last_verified_at` | Date the details were last checked |
| `status` | Draft, published, needs review, or retired |

Fields that are not confirmed by an official source must be omitted or explicitly labeled as unavailable/unverified. Do not fill missing fees, processing times, or eligibility rules with generated estimates.

## 6. Data sourcing and freshness

- Prefer the responsible department's official portal, notification, or published service charter as the source of truth.
- Record source URLs and verification dates for every published service. Keep the exact source available for users to open.
- Treat generated summaries as explanations of sourced information. They must not create or modify eligibility rules, fees, deadlines, or legal requirements.
- Define a review workflow for content additions and changes: source check, jurisdiction check, plain-language review, publication, and re-verification date.
- Flag expired or inaccessible links and records past their review interval for re-checking. Remove or clearly mark services that are discontinued or whose information cannot be verified.
- Where official sources conflict, show the conflict and direct users to the responsible authority; do not silently choose one value.

## 7. Suggested API contract

Routes are proposals and should follow the backend's existing API versioning and response conventions.

### `GET /api/v1/services`

Query parameters: `q`, `category`, `state_code`, `district_code`, `channel`, `page`, `page_size`.

Returns a paginated list of published service summaries. Search and filters must not expose draft or retired records.

### `GET /api/v1/services/{service_id}`

Returns the full published record, including source references, verification timestamp, and available channels.

### Optional saved checklist endpoints

- `GET /api/v1/me/service-checklists`
- `PUT /api/v1/me/service-checklists/{service_id}`
- `DELETE /api/v1/me/service-checklists/{service_id}`

These require an authenticated user and store only the user's checklist state and selected service identifier. Do not store document images or sensitive document numbers as part of this feature.

### Response behavior

- Use stable service identifiers and predictable pagination metadata.
- Return validation errors for invalid filters and a not-found response for unknown or unpublished identifiers.
- Clearly distinguish no results from unavailable service data.
- Include `last_verified_at` and sources in detail responses so the UI can communicate provenance.

## 8. Privacy, safety, and trust requirements

- Do not ask users to enter Aadhaar, passwords, OTPs, bank details, or payment details to browse service information or build a checklist.
- Profile-based suggestions require a clear explanation and consent. Users can browse without signing in or linking a profile.
- External application links must be labeled as external and display the responsible authority. Use HTTPS official domains where available.
- Never represent an external link as a JanSetu application submission. Explain that the government portal is responsible for submission, payment, status, and final decisions.
- Do not expose saved checklists across accounts. Enforce authorization on all user-specific checklist operations.
- Keep a visible correction/report-information action with the service identifier and source context.

## 9. Acceptance criteria

1. A user can open Government Services independently of the welfare schemes area.
2. A user can search or browse published services and filter results by applicable jurisdiction and category.
3. Every published detail page shows jurisdiction, available application route, sources, and last verification date.
4. Unknown fees, timelines, or requirements are not invented or presented as confirmed facts.
5. Users can understand the document checklist and application steps in the standard and Assisted Mode layouts.
6. The user can continue to the verified official channel, or is clearly told when no verified channel is available.
7. Browsing and checklist preparation do not require sensitive identifiers or government account credentials.
8. A signed-in user can save and remove a preparation checklist, and another user cannot access it.
9. Empty, stale, unavailable, and error states are clearly explained and do not imply that an application was submitted.
10. Service records with missing or overdue provenance are withheld from publication or visibly flagged for review.

## 10. Delivery phases

### Phase 1 — Discovery MVP

- Define the service catalog schema and editorial verification workflow.
- Add seeded, verified services for an explicitly selected initial jurisdiction.
- Implement search, categories, service detail pages, official links, and responsive/Assisted Mode presentation.

### Phase 2 — Preparation tools

- Add optional saved document checklists and print/share preparation summaries.
- Add district-level service-center discovery only where a reliable source is available.
- Add feedback and stale-record review tooling.

### Phase 3 — Integrations (separate approval and assessment)

- Evaluate official status lookup or application integrations individually, based on published APIs, authorization, security, and government terms.
- Until an integration is implemented and verified, all application submission, payment, and status actions remain on the official channel.

## 11. Open implementation decisions

- Which state/UT and service categories are the first catalog scope?
- Who owns source verification and how often should each category be re-checked?
- Should service centers be limited initially to existing known locations, or wait for a verified directory?
- Which localization languages are required for the first release?
- What authentication mechanism should protect optional saved checklists, given the current account implementation?
