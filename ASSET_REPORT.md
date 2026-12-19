# MoneyMapper Asset Report (Baseline)

Generated before compression and lazy-loading optimizations.

## Top 20 Largest Files in `dist/`

| # | Size (KB) | Path |
| --- | ---: | --- |
| 1 | 4,840.06 | `videos/hero-bg.mp4` |
| 2 | 1,945.99 | `assets/gold_brick-DOG7I5QG.png` |
| 3 | 1,247.46 | `assets/index-4QCKZGzE.js` |
| 4 | 983.52 | `images/news-oil-war.jpg` |
| 5 | 870.47 | `images/gold-bars.jpg` |
| 6 | 866.17 | `images/news-ocean.jpg` |
| 7 | 677.88 | `images/news-lens.jpg` |
| 8 | 574.40 | `assets/yearly_plan_1-DQav2L8h.png` |
| 9 | 572.78 | `images/user-avatar.jpg` |
| 10 | 549.18 | `assets/half_yearly_2-DW3SgKvi.png` |
| 11 | 525.06 | `assets/mascot-BlOZ9TSQ.png` |
| 12 | 505.43 | `assets/quarterly_plan-c5TUucHE.png` |
| 13 | 446.75 | `assets/spending1-Ki3H07Jc.png` |
| 14 | 256.96 | `icons/icon-512.png` |
| 15 | 256.93 | `assets/logo-CuqLTvhk.png` |
| 16 | 194.08 | `assets/index-BtwzUujK.css` |
| 17 | 75.52 | `images/score-story/img_4.jpg` |
| 18 | 74.56 | `images/score-story/img_2.jpg` |
| 19 | 67.97 | `images/score-story/img_7.jpg` |
| 20 | 65.41 | `images/score-story/img_1.jpg` |

## Grouped Totals (`dist/`)

| Group | Size (KB) | Size (MB) |
| --- | ---: | ---: |
| Images (`png`/`jpg`/`webp`/`svg`/`gif`) | 9,987.60 | 9.75 |
| Videos (`mp4`/`webm`) | 4,840.06 | 4.73 |
| JS (`js`/`mjs`) | 1,332.36 | 1.30 |
| CSS (`css`) | 202.82 | 0.20 |
| Fonts | 0.00 | 0.00 |
| Other | 4.01 | 0.00 |
| **TOTAL** | **16,366.86** | **15.98** |

## Homepage First-Visit Load (`/` — Hero, Navbar, Footer, initial sections)

| Resource | Size (KB) | Notes |
| --- | ---: | --- |
| `index.html` | 1.51 | HTML entry |
| `assets/index-4QCKZGzE.js` | 1,247.46 | Single eager JS bundle (includes all routes + sections) |
| `assets/index-BtwzUujK.css` | 194.08 | Entry stylesheet |
| `videos/hero-bg.mp4` | 4,840.06 | Hero background video (`preload="auto"`, `autoPlay`, 10.03s) |
| `assets/mascot-BlOZ9TSQ.png` | 525.06 | PhoneMockup (inside Hero) & HomeAiAssistantSection |
| `assets/logo-CuqLTvhk.png` | 256.93 | Navbar, Footer, PhoneMockup, DashboardPreview |
| `icons/icon-192.png` | 42.32 | Favicon |
| `assets/google-play-badge-T1Q3fmVP.webp` | 14.59 | Hero & Footer |
| `icons/features/*.svg` (4 files) | 3.20 | FeatureCards icons |
| **TOTAL FIRST VISIT** | **7,125.21** | **6.96 MB** |

*(Fonts: Google Fonts `Plus Jakarta Sans` is loaded externally via `<link>` in `index.html` and not included in `dist/`.)*

## Oversized Images (> 150 KB) in Target Folders

| File | Size (KB) |
| --- | ---: |
| `src/assets/app/logo.png` | 2,745.14 |
| `src/assets/app/gold_brick.png` | 1,945.99 |
| `public/images/news-oil-war.jpg` | 983.52 |
| `public/images/gold-bars.jpg` | 870.47 |
| `public/images/news-ocean.jpg` | 866.17 |
| `public/images/news-lens.jpg` | 677.88 |
| `src/assets/app/yearly_plan_1.png` | 574.40 |
| `public/images/user-avatar.jpg` | 572.78 |
| `src/assets/app/half_yearly_2.png` | 549.18 |
| `src/assets/mascot.png` | 525.06 |
| `src/assets/app/mascot.png` | 525.06 |
| `src/assets/app/mascot no background -s.png` | 525.06 |
| `src/assets/app/quarterly_plan.png` | 505.43 |
| `src/assets/app/spending1.png` | 446.75 |
| `public/icons/icon-512.png` | 256.96 |
| `src/assets/logo.png` | 256.93 |

## Videos (> 1 MB)

| File | Size (KB) | Size (MB) | Duration |
| --- | ---: | ---: | ---: |
| `public/videos/hero-bg.mp4` | 4,840.06 | 4.73 | 10.03 s |
