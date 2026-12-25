# FORLEARNING — Portfolio v3: Human-First + AI-Ready Dual-Layer Architecture

## The Big Picture: A Hospital Reception Desk + Structured EHR Feed

Think of the upgraded portfolio like a modern **hospital clinic**:

- **The Human Layer (`index.html` + `style.css`)** is the **reception desk and waiting room**. A tired ward manager or colleague scrolling on their phone during a break wants calm clarity in 10 seconds: *"Are you a safe, reliable nursing student (`sairaanhoitajaopiskelija`), do you have LOVe and Apotti, and how do I reach you?"* They should never be hit with a wall of IT jargon.
- **The Progressive Disclosure Layer (`<details><summary>`)** is the **patient folder on the desk**. The cover shows the key summary, status badge, and safety disclaimer. IT-minded readers or curious directors open the folder for the full story, tech stack, and links.
- **The Machine / AI Layer (`llms.txt`, `data/profile.json`, `robots.txt`, `sitemap.xml`, JSON-LD)** is the **structured HL7/EHR data feed**. Search engines, AI recruiting assistants, and browser agents read clean, unambiguous facts with strict boundaries (`isMedicalDevice: false`, `creditsAsOf: "2026-12"`, `validThrough: "2027-01-15"`) so they never hallucinate your title or claim an employer's production app as your own.

### Key File Map
```
sairaanhoitaja-portfolio/
├── index.html          ← 6-section human-first HTML + Schema.org JSON-LD
├── style.css           ← HUS Clinical Blue + compact mobile Hero + native accordion animations
├── main.js             ← Accessible mobile nav, date expiry, auto-open <details>, 1-click copy
├── llms.txt            ← Plain-Markdown briefing for LLMs & HR AI tools
├── data/
│   └── profile.json    ← Structured source-of-truth JSON (zero referee PII)
├── robots.txt          ← Crawler directives pointing to sitemap.xml
├── sitemap.xml         ← Canonical URL index (root + llms.txt)
└── images/             ← Preserved portraits & project previews
```

---

## Technical Decisions: Why X Over Y?

### 1. Native `<details><summary>` vs. Custom JS Tabs / Modals
We used native HTML `<details>` for all 5 project cards instead of JavaScript modals or hidden tabs.
- **Why it wins:** Zero JS required to toggle, built-in keyboard/screen-reader support, crawlable by AI and search bots, and still findable with browser Ctrl+F (`::details-content` uses `content-visibility: hidden` instead of `display: none`).
- **Trade-off:** Smooth height animation (`interpolate-size: allow-keywords`) is progressive enhancement — modern Chromium animates smoothly while Firefox/Safari toggle cleanly without breaking anything.

### 2. Dual-Layer AI Discovery (`llms.txt` + `data/profile.json` + JSON-LD)
- **Why all three:** JSON-LD feeds classic search engines (Google Rich Results), `data/profile.json` gives agents strict typed fields (like `isMedicalDevice: false` and `creditsTarget.isGoalOnly: true`), and `llms.txt` gives LLMs a concise, token-efficient Markdown briefing with copy-pasteable fact boundaries.
- **Trade-off:** You now maintain a **Single Source of Truth**. Whenever you cross 140 op or finish a placement, update `index.html`, `llms.txt`, and `data/profile.json` in the same commit.

### 3. Omitting Empty Optional URLs & Masking Referee PII
- Instead of shipping `"linkedin": "REPLACE_WITH_LINKEDIN_URL"`, we cleanly omitted optional fields that don't exist yet.
- Referee names stay out of `llms.txt` and `data/profile.json` (`availableOnRequest: true`) so personal contact info isn't scraped into AI training corpora or recruiting indexes.

### 4. Local-Date Expiration for Seasonal Availability
- Rather than manually deleting the "Christmas 2026–2027" text on January 16, `[data-valid-through="2027-01-15"]` auto-hides in `main.js` using explicit local `new Date(year, month - 1, day, 23, 59, 59, 999)` parsing (no UTC timezone drift).

---

## The Struggle Log (Every Bug We Caught & Fixed Today)

| # | Bug / Issue | Root Cause | Fix & Lesson |
|---|---|---|---|
| 1 | `Prosessianalyysi & prototypointiProsessianalyysi &amp; prototypointi` | Visual-editor duplicate + double-escaped entity | Rendered once cleanly as `Prosessianalyysi &amp; prototypointi` |
| 2 | `jokakehittää` & missing space in hero | Line break/span glued words in plain-text extraction | Clean headline with real whitespace around `<span class="accent">` |
| 3 | `päihdetyöUusin` | `Uusin` badge nested inline inside `<h3>` with no space | Separated into sibling inside `.timeline-title-row` flex container |
| 4 | `Suosittelija:Yhteystiedot` | Missing space after `</strong>` | Fixed to `<strong>Suosittelija:</strong> Yhteystiedot...` |
| 5 | `Influenssarokotuksen anno` | Finnish typo | Fixed to `anto` |
| 6 | `ammattiliitännäistä opintoja` | Unnatural Finnish grammar | Fixed to `Kuuluu hoitotyön ammatillisiin opintoihin` |
| 7 | `ympärillä olevat rajoitukset` | Unnatural Finnish grammar | Fixed to `näiden rajoitusten ehdoilla` |
| 8 | Hype word `salamannopeasti` & legal title risk | `<h2>Sairaanhoitaja, jolla on IT-tausta</h2>` & `mailto:?subject=Sairaanhoitajan%20sijaisuus` | Replaced with calm tone and strict `sairaanhoitajaopiskelija` + generic `Sijaisuuskysely` |
| 9 | Identical link labels (`GitHub`, `Avaa sovellus`) | Screen readers & AI agents couldn't tell 5 cards apart | Unique project-specific `<summary>` text and `aria-label` including visible text verbatim |
| 10 | Raw newline inside JS single-quoted string | Found in `sections-reference.html` `#copy-ai-btn` snippet | Escaped as `\n\n` and verified with `node --check main.js` |
| 11 | Injected editor noise (`data-page-node-id`, `__dm_no_drag_style__`) | Leftover attributes from a drag-drop web editor | Rewrote clean semantic HTML from scratch |
| 12 | Handoff package untracked in repo root | Contains `REPLACE_WITH_*` templates that could pollute GitHub Pages | Added `portfolio-agent-handoff-package/` to `.gitignore` |
| 13 | Duplicate standalone `#hanskatarina` before `#kokemus` | Repeated the Tarvikejärjestelmä story ahead of clinical experience | Removed standalone section and kept the concise glove hook inside `#projekti-tarvikejarjestelma` |
| 14 | Dual nav underline & stuck active highlight | `IntersectionObserver` `threshold: 0.25` failed on tall `#projektit` (>2000 px) | Replaced with deterministic scroll-position spy in `main.js` |
| 15 | Washed-out `.reveal` cards on fast jumps | `0.7s` fade-in stayed translucent after anchor jumps | Sped up to `0.35s` and immediately revealed elements already in/above viewport |
| 16 | Cropped square Microsoft Forms preview (`tarvikejarjestelma-preview.png`) | `object-fit: cover` clipped the form header in a `16:10` box | Switched that card's preview to `object-fit: contain` with white background and padding |
| 17 | Desktop Hero `2+1` CTA wrap & mobile pill/footer alignment | Fixed `max-width` / left-aligned pill / inline footer wrap | Widened `.hero-content`, tightened button padding, centered mobile availability pill, kept `.footer-org` together as `inline-block` |

---

## The Engineer's Mindset

1. **Automated Guardrails Beat Memory:** Running `verify_portfolio.py` turned 12 human checklist items into a repeatable regression test. Now any future typo, glued badge, leaked referee name, or `REPLACE_WITH_` marker fails fast before deploy.
2. **WCAG 2.5.3 ("Label in Name"):** Whenever you add `aria-label` to a button or link, start with or include the **exact visible text** (e.g., visible `"Avaa demo"` → `aria-label="Avaa demo — Tarvikejärjestelmä"`). That way voice-control users saying *"Click Avaa demo"* still hit the right target.
3. **Graceful Degradation:** The AI copy button tries `fetch('./llms.txt')` first, but if someone opens `index.html` directly via `file://` (where `fetch` fails due to browser CORS), it falls back to a concise built-in Markdown summary instead of breaking.
4. **Branch First, Merge After Human Read-Aloud:** Keeping all changes on `feat/human-first-ai-ready-v2` protects the live GitHub Pages site until Liutao reads the Finnish copy aloud and confirms it sounds authentic.

---

## Interactive Knowledge Check

### 1. The "Why" Question
Why did we hide the `React 19`, `Firebase`, `OCR`, and `ARIA` tags inside native `<details>` elements instead of putting them prominently at the top of each project card — even though recruiters in tech usually love seeing tech stacks right away?

### 2. The "What-If" Question
Suppose in March 2027 you cross **140/210 op** and Diak confirms you are eligible for nurse substitutions. Which **exact files and fields** must you update together so human visitors and AI search assistants never contradict each other?

### 3. The "Debug" Challenge
Look at the `data-valid-through="2027-01-15"` helper in `main.js`. If someone had written `new Date('2027-01-15')` and compared it directly against `new Date()` in Helsinki (`UTC+2`), what subtle off-by-hours bug could happen on the evening of January 15, 2027?
