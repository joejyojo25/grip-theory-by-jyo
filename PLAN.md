# Revenue Plan - Grip Theory by Jyo

A phased plan to turn the Grip Theory climbing journal into a sustainable revenue stream.
The approach keeps the site a genuine climbing-content brand (not a spam site) and grows it
alongside real climbing fieldwork.

## Guiding principles

- Content first. Traffic and trust are the multiplier for every paid channel below.
- Bilingual is a hidden advantage: English reaches a global audience, French earns local
  trust and stronger SEO for France-specific queries. Lean into both.
- Revenue starts small (tens of $/month) and compounds with the content library.
- Prefer honest, low-friction monetisation over display-ad networks that hurt the design.
- Community is the main pillar. Revenue follows a genuine, engaged community - not the
  other way round. Every decision should ask: does this deepen the community?
- Stay on GitHub Pages with no server or domain purchase until the community and content
  justify moving. Design everything so the move is low-overhead when it happens.

## Hosting constraint and migration readiness

Current position (Phase 0): no server, no purchased domain, hosted free on GitHub Pages.
The goal is to make the eventual move to a real domain and host a 30-minute task, not a
migration project. Everything below is chosen to be portable:

- Analytics: GA4 runs client-side (works on static hosting) and tracks by property, not
  host. Moving domains requires no analytics rework.
- Email list: stored with an external free provider (Buttondown or Substack). Domain
  independent; the list stays with the provider, never locked to the site.
- Content: articles are plain Markdown files in `src/content/posts/`. A clean content
  layer that can be rebuilt or re-uploaded anywhere without loss.
- Base URL: the Vite `base` is already configurable (one line) for a new domain.

When the community and audience justify it, the upgrade path is: buy a domain, point it at
the Pages site or a paid host, update one config value, and publish. No vendor lock-in and
no content re-architecture.

## Ready but dormant infrastructure (exists in the code, not yet activated)

The following is implemented in the repo but intentionally left OFF until decisions are
made. Nothing needs to be removed to stay inactive.

- Google Analytics 4 (GA4).
  - A Vite plugin injects the gtag script only into production builds.
  - The Measurement ID is read from the environment variable `VITE_GA_ID`, which the
    GitHub Pages deploy workflow maps to a repository variable named `GA_ID`.
  - Status: dormant. Until `GA_ID` is set in GitHub repository variables, no analytics
    script is emitted at all (verified no-op in the build).
  - To activate: create a GA4 property, copy the Measurement ID, and set the `GA_ID`
    repository variable (Settings, Secrets and variables, Actions, Variables). Redeploy.
- Newsletter signup section (bilingual EN/FR).
  - A signup form is added to the homepage, posting to a configurable endpoint
    (`VITE_NEWSLETTER_ENDPOINT`) with a mailto fallback (`VITE_NEWSLETTER_EMAIL`).
  - Status: dormant but visible. Until an endpoint is configured the button does not
    capture addresses; it falls back to opening an email compose window if an email is
    set, otherwise it shows a friendly error.
  - To activate: choose a provider (Buttondown or Substack recommended), set the
    subscribe endpoint or email as a GitHub Actions variable, and redeploy.

Decision point: choose the email provider and the exact community mechanics (below) before
activating either of these, so the infrastructure we switch on matches the community we
are trying to build.

---

## Phase 0 - Foundation (0-2 months, ~$0)

Goal: build a real, engaged community and trust before selling anything.

Content (the multiplier for everything).

- Replace the sample posts with real fieldwork notes (photos are being sorted now).
- Target 2-4 posts/month, bilingual.
- SEO-oriented topics that already match the posts: Fontainebleau circuits for beginners,
  Verdon approaches, Calanques packing lists.
- Let readers contribute: a "tell us your version" invitation at the end of posts seeds
  the community loop instead of a one-way broadcast.

Email and measurement.

- Activate the newsletter once the provider is chosen (see dormant infra above).
- Activate GA4 once the `GA_ID` is ready (see dormant infra above).

Distribution and community seeding.

- Share on climbing communities (r/climbing, UKBouldering, climbing forums, Facebook
  climbing groups). Engage genuinely, no spam-style self-promo.
- Ask questions in posts and replies to start threads rather than broadcasting.

## The Community Pillar (the main strategic focus)

This section is a working draft. It exists to be thought through - not rushed. The core
question guiding all of it: "how do we build a community people actually want to belong to,
that outlives any single post?"

Why community is the main pillar.

- Revenue (memberships, guides, B2B, events) depends on trust and loyalty. Nobody pays a
  stranger for a PDF; people pay someone they feel part of.
- A community compounds. Content is a single-use asset; a community is a durable one.
- Climbers already organise in tight, regional, trust-based networks. A journal that
  behaves like one of those networks, rather than a media brand, fits the culture.

Candidate mechanics to develop (decide and prioritise later - not implemented).

- The Field Letter (email).
  - A quiet, occasional newsletter with a fixed cadence and a clear promise (field notes,
    routes, gear discoveries). Volume is not the goal; usefulness is.
- A readers' voice.
  - "Reader routes", "your best local beta", trip reports sent by readers and published
    with credit. This turns passive readers into contributors and owners.
- Have-a-go prompts.
  - A short, approachable challenge per post (a move to try, a checklist to use, a crag
    to visit) with an invitation to reply with results.
- Shared spaces.
  - A lightweight discussion space (Discord or a GitHub Discussions instance hosted on the
    existing Pages site is a zero-server option) for route beta, gear questions and
    trip-share. Later a small fee-only tier if it takes off.
- Local meetups / field days.
  - Begin as free, low-fi gatherings at Fontainebleau or a local wall, announced through
    the newsletter. Proof of a real community before any paid events.
- Transparency.
  - Publish what the journal earns and where it goes. Alignment with the reader builds the
    deepest trust and protects against the brand turning into noise.

Open questions to resolve before committing effort (thinking points, not code).

- What is the smallest reason someone would first subscribe? (Entry hook.)
- What keeps someone subscribed month two, month six? (Retention hook.)
- Where do members talk to each other as well as to us? (Two-way vs one-way.)
- How do we invite contribution safely and fairly (credit, moderation) without it
  becoming a support burden?
- At what audience size does a paid tier become appropriate, and what is the free vs paid
  boundary that feels fair to the community rather than greedy?
- How does a bilingual community stay coherent across English and French members?

Community-first metrics to track (once analytics is live).

- Not vanity: active subscribers, reply and contribution rate, returning visits, and
  share of readers who become contributors. These matter more than raw pageviews.

## Phase 1 - Low-friction revenue (3-6 months)

Goal: first money with zero product to build, offered to a community that already trusts
the journal.

- Affiliate / recommendation links.
  - Climbing gear (pads, shoes, ropes, cams) via Amazon Associates, Backcountry, or
    European outfitters such as Decathlon and UK Climbing.
  - Natural fit in the "kit that quietly saves the day" posts (the gear category).
  - Always disclose links; the journal's honesty is its brand.
- Digital products (cheap to build, high margin).
  - PDF route planners / guide packs: "Your first weekend in Fontainebleau - printable
    checklist and circuit planner."
  - A polished Fontainebleau / Calanques / Verdon approach PDF.
  - Sell via Gumroad or Lemon Squeezy.
- Donations / "buy me a chalk".
  - Ko-fi or Buy Me a Coffee with a tasteful footer link.
  - Zero effort and low yield, but it starts the funnel and signals support is welcome.

## Phase 2 - Scaling revenue (6-12 months)

Goal: real income from a community that is already built.

- Paid membership / newsletter tier.
  - Substack paid tier or Memberful: monthly field notes, gear-tester reviews, early
    access to guides.
  - "Grip Theory Field Club": members get detailed route and access PDFs.
- B2B: regional guide collaborations.
  - Partner with French outfitters, climbing gyms, or gites near Fontainebleau / Verdon
    for sponsored content or listed "field partners".
- Paid community events.
  - Weekend bouldering field days and small clinics, offered first to subscribers as a
    natural extension of the (free) community meetups.
- Ads (the last resort).
  - Only once traffic is meaningful (approximately 10k+ monthly visits).
  - Keep it clean: a single sponsor block, not display ad networks.

## Phase 3 - Optional / long-term

- Hosted field trips and meetups (paid weekend bouldering clinics).
- Paid consulting: route-setting notes and crag-access advocacy writing.
- Membership academy: a structured "learn to climb in France" course.

---

## Priority order (thinking phase)

1. Decide the community mechanics (see the Community Pillar section) - the main pillar.
2. Newsletter + email capture - the foundation for community and everything else.
3. Affiliate links in gear-related posts - easiest first revenue.
4. One paid PDF guide (Fontainebleau planner) - proves people will pay.
5. Publish consistently to grow the audience that powers all of the above.

## Honest caveats

- The single biggest driver is real content volume plus SEO, multiplied by a genuine
  community. The site currently has 3 sample posts and dormant analytics and email, so
  Phase 0 and the community pillar are the real unlock.
- Expect small initial returns that compound as the content library and community grow.
- Community building is slow and cannot be bought. Resist the urge to accelerate it with
  ads or spam early on; it would undermine the trust the whole plan depends on.
