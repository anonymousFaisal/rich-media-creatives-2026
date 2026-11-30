# Torn Paper Screen Takeover — Google Ad Manager setup

The reader's own news page (live capture) becomes the paper. They tear it by hand, it rips in two, and the brand is revealed.

## Files

| File | Use |
|---|---|
| `gam-creative-code.html` | **Paste this into GAM.** Self-contained: config + engine + loader. |
| `gam-creative-code-hosted.html` | Lighter alternative. Use it if GAM rejects the large snippet, or if you want to update the engine without re-trafficking. Needs `torn-takeover.hosted.js` on your CDN. |
| `torn-takeover.hosted.js` | The engine, for the hosted version. |
| `demo-portal.html` | A fictional portal that serves the creative exactly as GAM does, for testing and client demos. |

## 1. Publisher side (one-time, per portal)

- The portal needs an **out-of-page slot**, for example `googletag.defineOutOfPageSlot('/NETWORK_CODE/takeover', 'div-gpt-takeover')` with a matching `<div>`. If there is no out-of-page slot, a **1x1** slot also works.
- **SafeFrame must be off for this slot.** If the site calls `googletag.pubads().setForceSafeFrame(true)`, exclude this slot.
- The site's Content Security Policy (if any) must allow inline scripts and `cdnjs.cloudflare.com`. Most Bangladeshi portals don't set a CSP.

## 2. Ad Manager

1. **Line item:** Sponsorship or Standard. Expected creative: **Out-of-page** (or 1x1). Target the portal's takeover ad unit.
2. **Frequency cap:** 1 impression per user per day is recommended.
3. **Creative:** New creative → **Custom**.
   - Code snippet: paste all of `gam-creative-code.html`.
   - Click-through URL: the brand's landing page. It feeds `%%DEST_URL%%`, and GAM counts the click through `%%CLICK_URL_UNESC%%`.
   - **Untick "Serve into a SafeFrame".** If this stays ticked, the ad cannot reach the page and does nothing.
4. **Test:** use "Preview on site". Set `debug: true` in the config to see logs in the browser console, such as `paper source: live` and the capture time.

## 3. Config (top of the snippet)

| Key | Default | Meaning |
|---|---|---|
| `paperSource` | `'live'` | `'live'` = capture the reader's page · `'screenshot'` = use the screenshot URLs · `'drawn'` = generic newspaper |
| `screenshotDesktop` / `screenshotMobile` | empty | Fallback if live capture fails or takes longer than `captureTimeout`. Upload 1440×900 and 390×844 shots of the portal's homepage. |
| `brand.imageDesktop` / `brand.imageMobile` | empty | Full-bleed brand artwork behind the paper. Empty = built-in NOVA demo. |
| `brand.ctaText`, `brand.showCta` | `Discover now` | Button over the artwork |
| `trigger` | `'load'` | `'scroll'` waits until the reader scrolls `scrollTrigger` px |
| `revealAfter` | `2.2` | How much tearing before it rips in two. Lower = sooner. |
| `autoTearAfter` / `autoRevealAfter` | 6 s / 16 s | Demo tear / automatic rip if the reader does nothing |
| `autoCloseAfterReveal` | 10 s | Returns the page automatically after the reveal (0 = stay open) |
| `trackers` | empty | Optional pixel URLs per event: `shown`, `first_tear`, `reveal`, `click`, `close`, `auto_close`, `paper_live`, `paper_screenshot`, `paper_drawn`, `blocked` |

## How it works

1. GAM renders the creative in a friendly (same-origin) iframe.
2. The loader finds the publisher window and runs the engine there, so it survives slot refreshes.
3. Page scroll is locked, html2canvas captures exactly what the reader sees (scale capped at 1.5×), and the overlay appears on top. It's pixel-matched, so the reader sees no change until the first tear.
4. The overlay lives in a Shadow DOM, so publisher CSS can't break it and it can't break the publisher.
5. Close or auto-close removes everything and restores scrolling.

## Checks per portal before going live

- **Live capture quality:** some sites use CSS that html2canvas draws imperfectly, for example `object-fit` images or unusual fonts. Preview on desktop and mobile. If it looks off, set `paperSource: 'screenshot'` for that portal's line item.
- **Capture speed:** heavy homepages can take 1–2 s on low-end phones. The page simply looks normal during that time. If it goes over `captureTimeout`, the screenshot fallback is used.
- **Better Ads Standards:** full-screen overlays on mobile can be flagged as intrusive. Keep Close visible from the start (it is), keep the 1-per-day cap, and keep the auto-close.
