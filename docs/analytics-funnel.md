# Analytics Funnel — PostHog Configuration & Baseline

This document describes the conversion funnel instrumentation for ResuMatch AI,
the PostHog dashboard configuration, and the current baseline metrics.

## Funnel Steps

The core conversion funnel tracks the path from first visit to paid upgrade:

| # | Step | Event Name | Where Fired | Stage |
|---|------|-----------|-------------|-------|
| 1 | Visit | `page_viewed` (property `page: "landing"`) | Landing page mount | Awareness |
| 2 | Sign Up | `page_viewed` (property `page: "sign-up"`) | Sign-up page mount | Activation |
| 3 | Upload | `resume_uploaded` (properties `fileName`, `fileType`, `fileSize`) | UploadZone on file selection | Activation |
| 4 | Analysis | `analysis_completed` (properties `score`, `matchedKeywords`, `missingKeywords`) | Dashboard after `/api/match` succeeds | Core value |
| 5 | Upgrade | `premium_upgrade_started` (property `plan`) | Pricing page checkout button | Monetization |

## Event Taxonomy (Complete List)

### Funnel / Core Events
| Event | Properties | Purpose |
|-------|-----------|---------|
| `page_viewed` | `page`, `step?`, `timestamp` | Page-level visit tracking across the app |
| `resume_uploaded` | `fileName`, `fileType`, `fileSize` | Resume file ingestion (funnel step 3) |
| `analysis_completed` | `score`, `matchedKeywords`, `missingKeywords` | Successful ATS analysis (funnel step 4) |
| `premium_upgrade_started` | `plan` | Checkout initiation (funnel step 5) |
| `export_downloaded` | `format` | PDF/DOCX export usage |

### Engagement Events (pre-existing)
| Event | Where |
|-------|-------|
| `extension_opened` | BrowserExtension FAB |
| `extension_tailor_clicked` | BrowserExtension |
| `extension_cover_letter_clicked` | BrowserExtension |
| `extension_upgrade_clicked` | BrowserExtension |
| `extension_dashboard_link_clicked` | BrowserExtension |
| `nav_item_clicked` | Sidebar |
| `upgrade_clicked` | Sidebar |
| `sidebar_refer_clicked` | Sidebar |
| `referral_modal_opened` / `_closed` / `_link_copied` / `_share_clicked` | ReferralModal |
| `onboarding_closed` / `_email_submitted` / `_completed` | OnboardingModal |
| `success_story_cta_clicked` | SuccessStoryBanner |

## PostHog Dashboard Configuration

### 1. Signup Funnel (Insight: Funnel)
Ordered steps, each matching the event below:

1. `page_viewed` where `page = "landing"`
2. `page_viewed` where `page = "sign-up"`
3. `resume_uploaded`
4. `analysis_completed`
5. `premium_upgrade_started`

### 2. Conversion Rate (Insight: Trend)
Formula: unique `premium_upgrade_started` ÷ unique `analysis_completed` (or ÷ unique `page_viewed` landing for top-of-funnel). Display as a percentage line chart.

### 3. Daily Active Users (Insight: Trends)
Count of unique users who fired any event per day. Use a breakdown by event name to see activity mix.

### 4. Export Usage (Insight: Trends)
Count of `export_downloaded` events, broken down by `format` (PDF vs DOCX).

### Setup Notes
- PostHog loads automatically via `AnalyticsProvider` in the root layout, but only when
  `NEXT_PUBLIC_POSTHOG_KEY` is set (and optional `NEXT_PUBLIC_POSTHOG_HOST`).
- Users are identified via `posthog.identify()` on sign-in (`user.id` + email + name).
- All events are captured client-side through the safe `captureEvent()` wrapper in
  `src/lib/analytics.ts` (no-ops when PostHog isn't loaded).
- `capture_pageview` and `capture_pageleave` are enabled in the init config.

## Baseline Metrics

> **Status:** Instrumentation is complete. These are placeholder baselines pending
> PostHog credentials (`NEXT_PUBLIC_POSTHOG_KEY`) and live traffic.

| Metric | Baseline | Target (6 mo) | Notes |
|--------|----------|---------------|-------|
| Landing → Sign-up | — | 15–25% | Track once traffic flows |
| Sign-up → Upload | — | 60–70% | Primary drop-off risk |
| Upload → Analysis | — | 80–90% | Should be near-automatic |
| Analysis → Upgrade | — | 5–10% | Freemium conversion |
| Daily Active Users | 0 | 200+ MAU | Business plan goal |
| Export usage | 0 | — | Monitors premium value |

**How to establish a real baseline:** after connecting PostHog and running for
1–2 weeks with real traffic, snapshot the funnel conversion rates above and update
this table.

## Local Database Metrics (Separate from PostHog)

The admin dashboard at `/admin` (and `GET /api/admin/stats`) exposes SQLite-backed
metrics: total users, resumes, analyses, cover letters, payments, avg match score,
plan distribution, and a 14-day activity chart. These are authoritative for
DB-persisted activity; PostHog is authoritative for anonymous visit/funnel behavior.
