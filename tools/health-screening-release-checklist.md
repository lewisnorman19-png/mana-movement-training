# Health screening release gate — draft
Do not enable real health collection or merge as a production-ready screening system until all gates pass.

## Existing database inspection
The current extended-profile SELECT policy uses share_with_coach, a matching client_program_assignments row, and the coach role in JWT app_metadata. Assignment policies allow coaches to manage their own assignments. Consequently an assignment alone is insufficient proof that a client authorised a particular coach to view medical information. Do not reuse the general sharing boolean for health information.

## Required design
- Separate explicit client-controlled health sharing grant identifying the specific coach; default denied, with revocation enforced on every read.
- Verify current assignment and coach role as additional conditions, not substitutes for consent. Do not trust user_metadata.
- Record actual reviewed document versions and server timestamps; validate submissions server-side and atomically record collection consent and questionnaire.
- Keep client answers separate from coach review records; clients cannot set professional clearance or review status.
- Limit coach-facing status to explicitly authorised clients; no health details in ordinary profile queries, logs, analytics, or local storage.
- Define retention, correction, access, withdrawal and deletion processes before enabling collection.
- Official APSS wording, permissions, referral pathway and youth eligibility require review. The prototype is not a completed APSS or a medical clearance.
- Final notices and participation agreements need legal/insurance review.

## Required test matrix (fictional data only, isolated environment)
- Anonymous access denied; client A cannot read or change client B's data.
- Assigned coach without specific health sharing grant denied; unrelated coach denied even if general profile sharing is true.
- Coach-created assignment alone cannot unlock health records; grant to coach A cannot unlock coach B.
- Revocation, removed assignment and revoked coach role deny subsequent reads.
- Client cannot forge another user's ID, coach review, timestamps or approved document versions.
- Reject missing required consent, invalid questionnaire, unsupported age pathway; optional coach sharing is never preselected.
- Referral and incomplete states must not unlock new training; verify all exercise entry points once gating is implemented.
- Test login, account switching, all profile sections, DOB, photo upload, save, mobile and laptop; no regression in Coach Hub or payments.

No production database migration, client health collection, or medical coach access has been enabled by this draft.
