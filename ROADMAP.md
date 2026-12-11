# Church Platform Build Tracker & Roadmap

> **Platform Architecture**: Unified Next.js 15 App Router (Modular Monolith)  
> **Database & ORM**: PostgreSQL + Prisma ORM  
> **Styling & UI**: Tailwind CSS, Cinematic Design Tokens, Framer Motion, Lucide  
> **Payments**: Paystack Gateway  
> **Last Updated**: October 2026

---

## 📊 Phase Progress Dashboard

| Phase | Description | Status | Progress |
| :--- | :--- | :--- | :--- |
| **Phase 0** | Technical Architecture & Design Foundation | **Completed** | 100% |
| **Phase 1** | Public Marketing & First-Time Visitor Experience | **Completed** | 100% |
| **Phase 2** | Media, Sermons & "Church Online" Hub | **Completed** | 100% |
| **Phase 3** | Online Giving & Financial Security (Paystack) | **Completed** | 100% |
| **Phase 4** | Authentication & Member Portal | Planned | 0% |
| **Phase 5** | Events, Ticketing & QR Check-In | Planned | 0% |
| **Phase 6** | Pastoral Care, Confidential Prayer & Ministries | Planned | 0% |
| **Phase 7** | Administrative Backoffice (CMS & Operations) | Planned | 0% |
| **Phase 8** | Advanced Innovation (AI Bible Study, SMS & Polish) | Planned | 0% |

---

## 🟢 Phase 0: Technical Architecture & Foundation `[COMPLETED]`
*Goal: Establish project scaffolding, database schema, design system, and clean compilation.*

- [x] **Card 0.1: Project Scaffolding & Tooling**
  - [x] Next.js 15 (App Router), React 19, Strict TypeScript.
  - [x] ESLint, PostCSS, and path aliases (`@/*` pointing to `./src/*`).
  - [x] Verified zero-error compilation build.
- [x] **Card 0.2: Database Engine & Prisma Schema**
  - [x] PostgreSQL relational schema created in `prisma/schema.prisma`.
  - [x] Core models defined: `ChurchProfile`, `User`, `Family`, `GivingTransaction`, `PrayerRequest`, `AuditLog`.
  - [x] Prisma Client generated and typed.
  - [x] Resilient fallback service `getChurchProfile()` for unseeded development.
- [x] **Card 0.3: Cinematic Design System & Tokens**
  - [x] Theme colors: Obsidian dark canvas (`#090A0F`, `#12141D`), church gold (`#D4AF37`, `#C5A880`).
  - [x] Typography tokens: Editorial display serif (`Cinzel`) and modern sans (`Plus Jakarta Sans`).
  - [x] Primitives: `Button`, `Card`, `Badge`, `Container`, `Navbar`, `Footer`.
  - [x] Route structure: `/`, `/about`, `/visit`, `/sermons`, `/live`, `/ministries`, `/events`, `/give`, `/portal`, `/admin`.

---

## 🟢 Phase 1: Public Marketing & First-Time Visitor Experience `[COMPLETED]`
*Goal: Give the church an exceptional public face that warmly welcomes and converts visitors into attendees.*

- [x] **Card 1.1: Dynamic Church Settings & Profile Engine** `[COMPLETED]`
  - [x] Zod validation schema (`church-profile.schema.ts`) for identity, contact, schedule items, and social links.
  - [x] Core service & Server Action (`updateChurchProfileAction`) with automatic cache revalidation (`revalidatePath`).
  - [x] Interactive Admin Settings UI (`/admin/settings`) with multi-tab editor and real-time live preview.
  - [x] Dynamic service schedule editor (add/edit/delete weekly service times).
  - [x] Connected dynamic settings directly to public `Navbar` and `Footer` layouts.
  - [x] Seed script (`prisma/seed.ts`) and `db:seed` configuration.
- [x] **Card 1.2: Cinematic Editorial Homepage** `[COMPLETED]`
  - [x] Dynamic real-time `ServiceCountdown` component with active live state and day/hour/min/sec countdown blocks.
  - [x] Editorial `PastorWelcome` address section with leadership message and vision note.
  - [x] `FeaturedSermon` highlight banner with scripture anchor and interactive quick-play video modal.
  - [x] Foundational three-pillar cards (Biblical Preaching, Authentic Fellowship, Care & Prayer).
  - [x] `CommunityStories` section with real member testimonies and praise report triggers.
  - [x] Plan a Visit full-width invitation banner.
- [x] **Card 1.3: "Plan a Visit" Experience (`/visit`)** `[COMPLETED]`
  - [x] Database model `VisitRegistration` & `VisitStatus` enum in Prisma.
  - [x] Zod validation schema (`visit.schema.ts`) and Server Action (`registerVisitAction`) with graceful DB fallback.
  - [x] Interactive `PlanVisitForm` component with dynamic Sunday date calculator, service selector, and family/kids tracking.
  - [x] VIP Guest Access Pass digital badge confirmation screen with parking directions.
  - [x] 4-pillar "What to Expect" visual guide (Greeters, Secure Kids, Dress Code, Lounge).
  - [x] Step-by-step Sunday morning arrival walkthrough.
  - [x] Interactive campus directions card and `VisitFaq` accordion component.
- [x] **Card 1.4: About & Beliefs (`/about`)** `[COMPLETED]`
  - [x] Comprehensive `StatementOfFaith` component with 6 core orthodox doctrines and scripture citations.
  - [x] `LeadershipTeam` directory showcasing pastoral roles, vision bios, and ministry departments.
  - [x] `ChurchStory` component detailing the historical journey milestones from 2011 to present day.
  - [x] 5 Guiding Spiritual Convictions grid (Truth, Worship, Generosity, Family, Kingdom Impact).
  - [x] Wide Vision & Mission cards with dynamic church settings integration.
- [x] **Card 1.5: Contact & Inquiries Pipeline (`/contact`)** `[COMPLETED]`
  - [x] Database model `ContactInquiry` & `ContactCategory` enum in Prisma.
  - [x] Zod validation schema (`contact.schema.ts`) and Server Action (`submitContactInquiryAction`) with anti-spam honeypot.
  - [x] Interactive `ContactForm` component with inquiry category routing and confirmation reference ticket.
  - [x] Complete `/contact` page with direct phone lines, office hours schedule, emergency pastoral care hotline, and Google Maps button.
  - [x] Navbar and Footer updated with clean `/contact` routing.

---

## 🟢 Phase 2: Media, Sermons & "Church Online" Hub `[COMPLETED]`
*Goal: Empower congregation members to engage with sermons and live worship anywhere in the world.*

- [x] **Card 2.1: Sermon Archive & Search Engine (`/sermons`)** `[COMPLETED]`
  - [x] Prisma `Sermon` schema updated with `topic` field and indexing.
  - [x] Multi-field search service (`getSermons`) supporting title, scripture, series, speaker, and topic filters.
  - [x] Curated fallback library ensuring sermons are immediately searchable and playable.
  - [x] Interactive `SermonFilterBar` syncing with URL search params.
  - [x] `SermonCard` component with series chip, duration badge, and video player modal.
  - [x] `SermonPagination` controls for paginated navigation.
  - [x] Complete `/sermons` route with responsive grid and zero-result reset triggers.
- [x] **Card 2.2: Individual Sermon Detail (`/sermons/[slug]`)** `[COMPLETED]`
  - [x] Dedicated `SermonMediaPlayer` supporting both 16:9 Video Broadcast and Audio Podcast modes.
  - [x] Audio player features: seek progress bar, 15s skip buttons, mute toggle, and playback speed selector (1x, 1.25x, 1.5x, 2x).
  - [x] `SermonShareBar` with one-click direct sharing to WhatsApp, Facebook, X (Twitter), and Copy Link.
  - [x] `SermonStudyNotes` highlighting scripture anchor, 3 key message takeaways, and print/save notes.
  - [x] `RelatedSermons` component querying other messages from the same series.
  - [x] Dynamic OpenGraph SEO metadata generation (`generateMetadata`).
- [x] **Card 2.3: "Church Online" Live Sanctuary (`/live`)** `[COMPLETED]`
  - [x] Automatic stream status detection (Live, Countdown, or Replay).
  - [x] Database model `SpiritualDecision` & enum `SpiritualDecisionType` in Prisma.
  - [x] "Need Prayer Right Now?" real-time intercession submission with DB and fallback persistence.
  - [x] "I Surrendered My Life to Christ Today" decision card with pastoral follow-up tracking.
  - [x] Live giving quick card and expandable digital service bulletin with scripture anchors.
  - [x] Cinema Mode toggle and real-time viewer count simulation.
- [x] **Card 2.4: Audio Podcast RSS Feed (`/api/podcast.xml`)** `[COMPLETED]`
  - [x] Standards-compliant RSS 2.0 feed with iTunes & Content XML namespaces (`podcast-feed.service.ts`).
  - [x] Dynamic route handlers at `/api/podcast.xml` and root `/podcast.xml` with HTTP cache headers.
  - [x] Interactive `PodcastSubscribeModal` & `PodcastSubscribeButton` supporting Apple Podcasts, Spotify, and 1-click RSS feed copying.
  - [x] Integrated into `/sermons` hero, banner, and global `Footer` links.

---

## 🟢 Phase 3: Online Giving & Financial Security (Paystack) `[COMPLETED]`
*Goal: Enable transparent, secure, and auditable tithes, offerings, and pledges.*

- [x] **Card 3.1: Giving Flow & Purpose Selection (`/give`)** `[COMPLETED]`
  - [x] Comprehensive 8-category giving breakdown (Tithe, General Offering, Building Project, Missions, Thanksgiving, Firstfruits, Welfare & Benevolence, Sacrificial Seed) with scripture citations.
  - [x] Multi-currency engine supporting NGN (₦), USD ($), GBP (£), and EUR (€) with dynamic preset amount pills and custom input.
  - [x] Frequency selection: One-time gift vs. Monthly recurring partner commitment.
  - [x] Anonymous giving toggle, donor validation (`giving.schema.ts`), and dedication/prayer request textarea.
  - [x] Server Action (`submitGivingIntentAction`) with DB and in-memory fallback persistence.
  - [x] Direct wire & bank transfer directory with 1-click account number copying.
  - [x] Financial integrity pillars and interactive giving FAQ accordion.
- [x] **Card 3.2: Paystack Gateway Integration** `[COMPLETED]`
  - [x] Server-side payment initialization (`initializePaystackTransaction`) with secret key protection.
  - [x] Verification API callback handler (`verifyPaystackTransaction` and `verifyGivingPaymentAction`).
  - [x] Development Sandbox Simulation mode supporting full end-to-end checkout without credentials.
  - [x] Verification route (`/give/verify`) rendering official digital receipt with printable PDF layout.
  - [x] Direct handoff button in `GivingFlow` with redirect loading states.
- [x] **Card 3.3: Webhook Idempotency & Financial Audit Ledger** `[COMPLETED]`
  - [x] Webhook route handler (`/api/giving/webhook`) with HMAC-SHA512 signature validation.
  - [x] Security alert logging and 401 Unauthorized rejection on forged signatures.
  - [x] Idempotent transaction reconciliation preventing double-crediting on webhook retries.
  - [x] Financial audit logging in Prisma `AuditLog` (`PAYMENT_RECONCILED_VIA_WEBHOOK`, `WEBHOOK_DUPLICATE_IGNORED`).
  - [x] Automated unique receipt generation (`REC-YYYY-XXXXXX`) for verified contributions.
  - [x] Health check endpoint (`GET /api/giving/webhook`).
- [x] **Card 3.4: Automated Receipts & Annual Giving Statements** `[COMPLETED]`
  - [x] Dynamic individual official tax receipt route (`/give/receipt/[receiptNumber]`) with ecclesiastical seal and pastoral signatory blocks.
  - [x] Printable PDF layout with `@media print` CSS optimization (hiding navigation and footers for clean paper output).
  - [x] Annual Giving Statement generator (`/give/statement`) with multi-year switcher (2026, 2025, 2024), category allocation, and itemized ledger table.
  - [x] Member Portal dashboard integration with 1-click statement download trigger.

---

## 🟢 Phase 4: Authentication & Member Portal `[COMPLETED]`
*Goal: Give church members their personalized spiritual home.*

- [x] **Card 4.1: Authentication & Role-Based Access Control (RBAC)** `[COMPLETED]`
  - [x] Production PBKDF2 password hashing service (`password.service.ts`) with 100,000 iterations and zero native binary dependencies.
  - [x] Signed HMAC-SHA256 session token management (`session.service.ts`) stored in HttpOnly cookies compatible with Next.js 15 Server Components.
  - [x] Dual-mode authentication service (`auth.service.ts`) with PostgreSQL Prisma persistence and pre-seeded development fallback accounts (`admin@nrabc.org`, `pastor@nrabc.org`, `finance@nrabc.org`, `member@nrabc.org`).
  - [x] Zod schema validation (`auth.schema.ts`) and Server Actions (`auth.actions.ts`) for login, registration, logout, and password recovery.
  - [x] Interactive UI: `LoginForm` with 1-click demo role credentials, `RegisterForm`, `ForgotPasswordForm`, and dynamic `UserSessionButton`.
  - [x] Public auth routes (`/login`, `/register`, `/forgot-password`) with React Suspense static prerendering boundaries, plus authenticated `/portal` entry.
- [x] **Card 4.2: Member Profile & Family Unit Management** `[COMPLETED]`
  - [x] Member profile data layer (`member-profile.service.ts`) with PostgreSQL Prisma persistence and curated fallback memory store.
  - [x] Comprehensive personal & contact profile: phone, residential address, city, date of birth, wedding anniversary, water baptism milestone, and emergency pastoral care contact.
  - [x] Household / Family Unit engine (`FamilyManagementCard.tsx`): create & edit family identity ("The Doe Household"), link spouse, children, and dependents.
  - [x] Sunday School Child Security Check-In PIN generator (`SEC-XXXX`) with 1-click clipboard copy, establishing the security anchor for Phase 5 child safety.
  - [x] Zod validation schemas (`member.schema.ts`) and Server Actions (`member.actions.ts`) with real-time UI notifications.
  - [x] Dedicated Member Sanctuary route at `/portal/profile` and Portal Navigation Bar linking Dashboard, Profile & Household, and Giving Statements.
- [x] **Card 4.3: Member Portal Hub (`/portal`)** `[COMPLETED]`
  - [x] Comprehensive Member Portal data layer (`portal.service.ts`) with DB queries and curated fallback repositories for passes, rosters, giving, and prayers.
  - [x] Digital QR Event Passes & Modal (`EventPassesSection.tsx`, `DigitalQrPassModal.tsx`) with ticket reference (`TKT-2026-XXXX`), attendee tier, seat assignment, and printable pass layout.
  - [x] Volunteer Ministry Rosters (`VolunteerRosterSection.tsx`) with service titles, call time, role badges, and 1-click "Confirm Attendance" / "Request Substitute" server actions.
  - [x] Reconciled Giving Ledger (`GivingLedgerSection.tsx`) with Year-to-Date verified total, category allocations, direct receipt viewer (`/give/receipt/[receiptNumber]`), and annual tax statement download.
  - [x] Pastoral Prayer Request Tracker (`PrayerRequestsSection.tsx`) with status progression (`NEW`, `IN_PRAYER`, `PRAISE_REPORT`), pastoral encouragement notes, and praise report celebration modal.
  - [x] Unified Portal Sanctuary Dashboard View (`PortalDashboardView.tsx`) with clickable metric filter cards and module tabs.
- [x] **Card 4.4: Spiritual Notes & Bookmarked Sermons** `[COMPLETED]`
  - [x] Spiritual notes and bookmarks data layer (`sermon-notes.service.ts`) with user session scoping and fallback persistence.
  - [x] Interactive `SermonBookmarkButton` integrated into sermon headers with instant toggle states.
  - [x] In-sermon study note editor (`SermonInlineNotesEditor.tsx`) rendered on `/sermons/[slug]` for capturing biblical revelations while streaming.
  - [x] Member Sanctuary Spiritual Notes Hub (`/portal/notes`, `MemberNotesHubView.tsx`) with search, filter tabs, note editor/modal, embedded audio players, and `@media print` physical study notes layout.
  - [x] Integrated into Portal Top Navigation Bar and Sanctuary layout.

---

## 🟢 Phase 5: Events, Ticketing & QR Check-In `[COMPLETED]`
*Goal: Streamline conferences, retreats, Sunday services, and child safety.*

- [x] **Card 5.1: Event Publishing & Capacity Limits (`/events`)** `[COMPLETED]`
  - [x] Extended Prisma schema with `EventCategory`, `EventStatus`, `RegistrationTier`, `Event`, and `EventRegistration` models.
  - [x] Multi-day schedules, guest speaker profiles, and venue capacity tracking engine (`event.service.ts`).
  - [x] Dual-mode query layer with DB persistence and 5 curated fallback conventions (Annual Faith Convention, Marriage Banquet, Cross-Over Vigil, IGNITE Youth Summit, Empowered Men's Breakfast).
  - [x] Interactive UI suite: `EventFilterBar` with query params, `EventCapacityBar` with urgency indicators, `EventCard`, `EventScheduleTimeline` with tabbed day-by-day itineraries, `EventSpeakerCard` with ecclesiastical badges, and `EventTicketTiersSection` with pricing perks.
  - [x] Public marketing hub (`/events`) with Suspense-wrapped filter navigation, search, and responsive cards grid.
  - [x] Dedicated event detail view (`/events/[slug]`) with theme scripture banners, full itinerary, speaker profiles, and fast-track reservation CTA.
- [x] **Card 5.2: Registration & Secure Digital QR Passes** `[COMPLETED]`
  - [x] HMAC-SHA256 tamper-evident cryptographic pass token engine (`event-pass-crypto.service.ts`).
  - [x] Dual-mode registration persistence layer (`event-registration.service.ts`) with capacity increment and duplicate scan prevention.
  - [x] Pure-SVG deterministic QR code generator (`QrCodeRenderer.tsx`) with zero native binaries or external npm dependencies.
  - [x] Fast guest & 1-click member registration form (`EventRegistrationForm.tsx`) with tier selector and Sunday School child-care counter.
  - [x] Registration route (`/events/[slug]/register`) pre-filling authenticated member profile data.
  - [x] Boarding-pass style digital credential view (`DigitalPassCard.tsx`) and dynamic pass route (`/events/passes/[token]`) with high-contrast QR code, gate access directions, seating area, copyable links, and printable PDF layout.
  - [x] Upgraded Portal digital pass modal (`DigitalQrPassModal.tsx`) with genuine SVG QR rendering.
- [x] **Card 5.3: Usher/Staff Mobile QR Scanner** `[COMPLETED]`
  - [x] Web Audio API feedback synthesizer with frequency-tuned chimes for successful check-ins, warning buzzers for duplicate scans, and mute toggles.
  - [x] Responsive handheld terminal interface ([`MobileQrScannerView.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/events/components/scanner/MobileQrScannerView.tsx)) featuring aiming crosshair, laser animation, and continuous scan mode.
  - [x] Duplicate scan protection with timestamp alerts ("Pass Already Admitted at 5:14 PM") and undo capability.
  - [x] Manual delegate lookup fallback ([`ManualAttendeeLookup.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/events/components/scanner/ManualAttendeeLookup.tsx)) with instant search by Name, Email, or Ticket Reference, and status filters.
  - [x] Live door statistics gauge (Admitted Ratio, remaining delegates, gate breakdowns).
  - [x] Dedicated usher terminal route at [`/portal/scanner`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28portal%29/portal/scanner/page.tsx) and integration into the Volunteer Ministry Roster.
- [x] **Card 5.4: Sunday School Child Check-In Security** `[COMPLETED]`
  - [x] Sunday School child security and attendance data layer ([`child-security.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/children/services/child-security.service.ts)) with dual-mode fallback repository.
  - [x] Double-tag security badge generator ([`ChildSecurityBadge.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/children/components/ChildSecurityBadge.tsx)): Tag 1 (Child Wearable Badge with bold name, age, classroom, emergency phone, and high-visibility red ALLERGY ALERT pill) + Tag 2 (Matching Parent Security Claim Ticket with claim PIN and child protection notice).
  - [x] Teacher / Staff Sunday School console ([`ChildCheckInConsole.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/children/components/ChildCheckInConsole.tsx)) with classroom filter tabs (Toddlers 1-3, Faith Explorers 4-7, Junior Disciples 8-12), 1-click family directory prefill, and active classroom rosters.
  - [x] Cryptographic pickup verification dialog with parent PIN validation (`SEC-XXXX`), instant authorized release confirmation, and security mismatch alarm warnings.
  - [x] Sunday School safety terminal route deployed at [`/portal/children`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28portal%29/portal/children/page.tsx) and linked into the Member Profile household card ([`FamilyManagementCard.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/member/components/FamilyManagementCard.tsx)).

---

## 🟢 Phase 6: Pastoral Care, Confidential Prayer & Ministries (100% COMPLETED)
*Goal: Protect member privacy while ensuring thorough pastoral care and team coordination.*

- [x] **Card 6.1: Confidential Prayer Request Engine** `[COMPLETED]`
  - [x] Ecclesiastical privacy and confidentiality permission service ([`prayer-permission.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/services/prayer-permission.service.ts)) enforcing three strict tiers: "Pastoral Team Only" (restricted to ordained pastors & author), "Care Intercessors" (vetted intercessory prayer warriors), and "Public Praise Wall" (global community faith board with anonymous masking).
  - [x] Dual-mode persistence layer ([`prayer.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/services/prayer.service.ts)) with Prisma DB support and comprehensive in-memory store pre-seeded with realistic church petitions, praise reports, and pastoral counsel notes.
  - [x] Public marketing and spiritual altar page ([`/prayer`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28public%29/prayer/page.tsx)) featuring the atmospheric Obsidian & Gold Hero ([`PrayerHeroSection.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/components/PrayerHeroSection.tsx)), multi-tier interactive submission console ([`PrayerSubmissionForm.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/components/PrayerSubmissionForm.tsx)), urgent pastoral crisis callback hotline banner, and public community praise board.
  - [x] Community Praise Wall ([`PublicPraiseWall.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/components/PublicPraiseWall.tsx)) with category filter pills, search input, answered testimony highlight boxes, and real-time interactive "I Prayed for This" encouragement counter.
  - [x] Dedicated Member Portal spiritual journal ([`/portal/prayer`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28portal%29/portal/prayer/page.tsx) & [`MemberPrayerTracker.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/prayer/components/MemberPrayerTracker.tsx)) with category metrics, pastoral counsel callouts, and 1-click praise report testimony publication.
  - [x] Seamless navigation integration across global [`Navbar.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/shared/components/Navbar.tsx), [`Footer.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/shared/components/Footer.tsx), and Portal dashboard ([`PrayerRequestsSection.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/portal/components/PrayerRequestsSection.tsx)).
- [x] **Card 6.2: Care Team Workflow & Follow-Up Tracker** `[COMPLETED]`
  - [x] Domain types and metadata ([`care.types.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/types/care.types.ts)) for 8 pastoral care categories (*Hospital Visitation, Bereavement & Grief, Marital & Family, Spiritual Crisis, Urgent Call, Welfare & Benevolence, New Convert Discipleship, General Care*), 4 urgency levels (*CRITICAL, HIGH, MEDIUM, LOW*), and 6 workflow pipeline statuses (*TRIAGE, ASSIGNED, IN_PROGRESS, FOLLOWED_UP, REFERRED, RESOLVED*).
  - [x] Dual-mode operational persistence layer ([`care.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/services/care.service.ts)) pre-seeded with realistic church cases (LUTH bedside surgery, bereavement support, marital mediation, elderly communion) and ministers roster (Pastor David Emmanuel, Pastor Ruth Alabi, Minister Joy Eze, Deacon Philip Adebayo).
  - [x] Zod validation schema ([`care.schema.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/validation/care.schema.ts)) and authorized server actions ([`care.actions.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/actions/care.actions.ts)) for initiating cases, reassigning ministers, changing workflow statuses, and appending chronological interaction logs.
  - [x] Pastoral Care Command Terminal UI:
    - [`CareDashboardHeader.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/components/CareDashboardHeader.tsx): Real-time metrics gauge (Active Cases, Critical Hospital/Bereavement alerts, Unassigned Triage count, Logged Touchpoints, Resolved Breakthroughs).
    - [`CareCaseCard.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/components/CareCaseCard.tsx): Urgency badges, 1-click dial/email shortcuts, venue tags, assigned minister indicators, and latest interaction excerpts.
    - [`CareCaseDetailModal.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/components/CareCaseDetailModal.tsx): Complete case dossier, minister reassignment selector, workflow pipeline updater, chronological interaction audit timeline with scripture references, and inline touchpoint logger form.
    - [`CareConsoleView.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/care/components/CareConsoleView.tsx): Global search, urgency & status tab pills, minister filter dropdown, care type filter, and "Initiate Care Case" modal dialog.
  - [x] Deployed route at [`/portal/care`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28portal%29/portal/care/page.tsx) with direct shortcuts linked from the Member Portal banner ([`PortalDashboardView.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/portal/components/PortalDashboardView.tsx)) and the Admin Operations dashboard ([`/admin`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28admin%29/admin/page.tsx)).
- [x] **Card 6.3: Ministry Departments & Volunteer Scheduling** `[COMPLETED]`
  - [x] 7 Department catalogs & directories ([`ministry.types.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/types/ministry.types.ts)): Ushers & Protocol, Voices of Grace Choir, Media & Livestream, Greeters & Hospitality, Technical & Facilities, Kingdom Kids Sunday School, and Intercessory Prayer Altar.
  - [x] Algorithmic conflict detection engine ([`volunteer-conflict.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/services/volunteer-conflict.service.ts)) identifying double-booking clashes across overlapping service times, back-to-back volunteer fatigue warnings, substitute request vacancies, and department understaffing alerts.
  - [x] Operational persistence service ([`ministry.service.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/services/ministry.service.ts)) managing service slots (First Service, Second Service, Midweek Communion), qualified volunteer rosters, shift assignments, and volunteer applications.
  - [x] Server actions and Zod validation ([`ministry.actions.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/actions/ministry.actions.ts) & [`ministry.schema.ts`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/validation/ministry.schema.ts)) for scheduling duty shifts, real-time response confirmations, and substitute postings.
  - [x] Upgraded public ministries marketing portal at [`/ministries`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28public%29/ministries/page.tsx) with interactive department directory cards ([`DepartmentDirectoryCard.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/components/DepartmentDirectoryCard.tsx)) and volunteer application modal ([`VolunteerJoinModal.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/components/VolunteerJoinModal.tsx)).
  - [x] Deployed dedicated department duty roster and conflict management terminal at [`/portal/roster`](file:///c:/Users/hp/Downloads/NRABC/src/app/%28portal%29/portal/roster/page.tsx) with operational metrics, conflict alert banners ([`ScheduleConflictBanner.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/components/ScheduleConflictBanner.tsx)), shift response cards ([`VolunteerShiftCard.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/components/VolunteerShiftCard.tsx)), and shift assignment dialog ([`AssignVolunteerModal.tsx`](file:///c:/Users/hp/Downloads/NRABC/src/modules/ministries/components/AssignVolunteerModal.tsx)) with pre-assignment collision checking.

---

## ⚪ Phase 7: Administrative Backoffice (CMS & Operations)
*Goal: Provide church staff with a central dashboard to run church operations without a developer.*

- [ ] **Card 7.1: Executive Dashboard & Analytics (`/admin`)**
  - Real-time Sunday attendance trends, weekly giving summaries, pending prayers.
- [ ] **Card 7.2: Content & Sermon CMS**
  - Upload sermons, schedule series artwork, and publish church announcements.
- [ ] **Card 7.3: People Directory (ChMS)**
  - Comprehensive member directory with household groupings and spiritual milestones.
- [ ] **Card 7.4: Financial Reconciliation Dashboard**
  - Giving reports by category, export to CSV/Excel, discrepancy alerts.

---

## ⚪ Phase 8: Advanced Innovation & Polish
*Goal: Add communication automation, spiritual tools, and production deployment.*

- [ ] **Card 8.1: WhatsApp / SMS Notification Pipeline**
  - SMS broadcast integration (e.g., Termii / Twilio) for service countdowns and urgent prayer alerts.
- [ ] **Card 8.2: Scripture Explorer & AI Bible Study Companion**
  - Backend-secured AI study tool with scripture citations and sermon archive cross-referencing.
- [ ] **Card 8.3: SEO, Performance & Production Launch**
  - OpenGraph social cards, `Church` JSON-LD schema markup, security headers, database backup scripts.

---

### How to use this file
As we work through each card, we will update the checkbox `[ ]` to `[x]` and keep your progress transparent and organized.
