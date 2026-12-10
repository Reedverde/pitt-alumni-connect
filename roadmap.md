# Roadmap

- [x] Schedule page hotel consolidation: HotelBlock deleted, WhereToStay (editions-driven) moved directly after the header. Done.
- [x] Donate work (plan approved): /donate route with Foundation, PayPal, Venmo cards and transparency notes; footer Endowment/PayPal/Venmo links all point at /donate; shared constants in src/lib/donate.ts; admin DonateQrPanel with three QRCodeSVG codes in the Schedule tab; PROJECT_STATE.md updated.
- [ ] Connected alumni redesign (plan approved, 7 phases: data foundations, Find Your Year cleanup, claim + missing-person, /me rebuild, annual card + tri-state control, organizer tools, visual pass).
  - [x] Phase 1: data foundations only — RSVP editable-until rule, event published flag, structured contact tips, archived coaches excluded from public coaches view, clearly named roster-stint view, admin-only reporting functions. No visible UI change. Done 2026-09-04, database only.
- [x] News reframed as the public change log for Alumni Weekend (2026-09-04): /news heading is "Weekend updates", schedule/venue/time changes lead, RSVP rollups are a secondary "Who is coming" section, every update carries a timestamp and a link into /schedule. Event add and event cancellation now queue pending updates, change summaries carry the new concrete time, admins get a "Queued a public update" toast plus an unmissable banner on the News tab. Day-of Discord action (`src/components/DiscordDayOf.tsx`) on /news and beside the current day on /schedule.
- [x] Automatic 9am daily bulletin, doors/relative timing, and the one Sept 30 locked-schedule email (2026-09-05). See PROJECT_STATE.md.
- Site audit correction: Schedule is the source of truth for current logistics, News explains what changed, Discord handles real-time coordination. News stays a first-class destination.
- [x] Bulletin timing, quiet-save limits and send guards (2026-09-05): the 9am bulletin posts only inside a 45-minute window and never catches up later, missed and failed mornings are recorded and shown to organizers, announced baselines are the exact snapshot printed, a quiet save can only settle the name and venue wording, one-time campaigns cannot be sent by the daily drip or by hand, one mailbox gets one copy, and Discord posts are claimed before they are made. Unit tests cover the rules.

## Current request
- [x] Update annual timing and 2027 coming-soon copy; preserve past schedules and claim-only off-season participation. Four claim-flow tests and desktop/phone browser checks passed.
- [x] Send the explicitly approved Kaimana announcement once through Resend. All 394 individual invitations accepted; exact recipients and sender checked against receipts; Brody and Mike mailbox excluded.

- [x] Add floating dismissible board key with accurate profile/contact states and community-help instructions. Desktop and phone interactions passed; off-season players/coaches share color rules, with seven tests passing.
