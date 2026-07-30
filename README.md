# Financial Accounting — Course Website
### B.Com Semester I · Academic Year 2026–27

A responsive, single-page course website built with **HTML5, CSS3, and vanilla JavaScript only** — no frameworks, no build step, no server. Open `index.html` directly in a browser, or publish it on GitHub Pages in a few minutes.

Built around NEP 2020, Outcome-Based Education (OBE), and Bloom's Revised Taxonomy.

---

## 1. Website overview

| Section | What it covers |
|---|---|
| **Home (Hero)** | Course title, programme, semester, academic year, and a "Start Learning" call to action |
| **About** | Course objectives, practical relevance, employability, ethics, and digital accounting |
| **Course Outcomes** | Six CO cards mapped to Bloom's Revised Taxonomy (Remember → Create) |
| **Weekly Schedule** | A responsive 16-week table: topic, learning activity, and assessment per week |
| **Learning Resources** | Books, notes, PPTs, videos, and links to SWAYAM, NPTEL, e-PG Pathshala, RBI, MCA, ICAI, and the syllabus |
| **Assessment Plan** | Weighted grade breakdown (Quiz, Assignment, Mid Semester, Presentation, Practical, End Semester) plus notes on CIA, OBE assessment, rubrics, and feedback |
| **Interactive Learning** | Placeholder buttons for a balance sheet simulation, journal entry practice, trial balance exercise, quiz, and financial statement analysis |
| **Faculty** | Instructor photo placeholder, name, role, office hours, email, and phone |
| **Contact** | Email, office address, a map placeholder, social icons, and a feedback form (front-end only) |
| **Footer** | Copyright, academic year, and quick links |

The design is fully responsive (mobile menu below 760px), keyboard-accessible, and uses `IntersectionObserver` for scroll-triggered fade-in animations.

---

## 2. Folder structure

```
financial-accounting-site/
├── index.html      # All page content and structure
├── style.css        # All styling (theme, layout, responsiveness, animation)
├── script.js         # All behaviour (nav, scroll animation, form, back-to-top)
└── README.md        # This file
```

No other files or folders are required. Everything runs by opening `index.html` — there is nothing to install and nothing to build.

---

## 3. How to upload to GitHub

**Option A — Upload through github.com**
1. Sign in to GitHub and click **New repository**.
2. Name it something like `financial-accounting-course` (any name works). Keep it **Public**.
3. On the new repo's page, click **Add file → Upload files**.
4. Drag in `index.html`, `style.css`, `script.js`, and `README.md`.
5. Commit the files directly to the `main` branch.

**Option B — Upload from the command line**
```bash
git init
git add .
git commit -m "Initial commit: Financial Accounting course site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/financial-accounting-course.git
git push -u origin main
```

---

## 4. How to enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages** (in the left sidebar).
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
5. Wait about 30–60 seconds. GitHub will show a green banner with your live site URL.

Every time you push a change to `main`, GitHub Pages automatically redeploys the site within a minute or two — no extra steps needed.

---

## 5. Website URL format

- **Project site** (repo named anything other than `username.github.io`):
  `https://YOUR-USERNAME.github.io/REPO-NAME/`
  Example: `https://amitgupta.github.io/financial-accounting-course/`

- **User/organisation site** (repo named exactly `YOUR-USERNAME.github.io`):
  `https://YOUR-USERNAME.github.io/`

If you later add a custom domain, set it in **Settings → Pages → Custom domain** and add the matching `CNAME`/`A` records at your DNS provider.

---

## 6. Customization guide

All content lives in plain, readable HTML/CSS — no build step or templating engine to fight with.

**Colours** — edit the CSS variables at the top of `style.css`:
```css
:root {
  --navy: #0A2647;       /* primary */
  --white: #FFFFFF;       /* secondary */
  --gold: #D4AF37;        /* accent */
  --hover-blue: #4FA8DA;   /* hover state */
  --card-bg: #F4F6F8;      /* card background */
}
```

**Course details** — search `index.html` for:
- `Financial Accounting`, `B.Com`, `Semester I`, `2026–27` → replace with your course/programme/term
- The six `<article class="co-card">` blocks under `id="outcomes"` → edit CO text, Bloom level, and description
- The `<table class="schedule-table">` rows under `id="schedule"` → edit week, topic, activity, assessment
- The `<div class="assess-card">` blocks under `id="assessment"` → edit weightage and labels
- The `<div class="faculty-card">` under `id="faculty"` → edit name, role, office hours, email, phone
- Placeholder links (`href="#"`) under Learning Resources and Interactive Learning → replace with real URLs

**Faculty photo** — replace the inline SVG placeholder inside `.faculty-photo` with an `<img src="your-photo.jpg" alt="Dr. ...">` tag, and add the image file to the repo.

**Feedback form** — the form in `index.html` (`id="feedback-form"`) currently only shows a confirmation message via `script.js`. To collect real submissions without a backend, connect it to a free form service (e.g. Formspree, Google Forms) by pointing the form's `action` attribute at that service's endpoint, or replace the JS handler with a `fetch()` call to your own API.

**Google Map** — replace `.map-placeholder` in `index.html` with a real embedded map iframe once you have your department's address and an embed URL.

---

## 7. Accessibility & SEO notes

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`) and a "Skip to main content" link are included.
- All interactive icons have `aria-label`s; decorative icons are `aria-hidden`.
- Colour contrast follows the navy/white/gold palette at readable ratios; focus states are visible on all interactive elements.
- `<meta name="description">`, keywords, and Open Graph tags are set in the `<head>` — update them to match your institution and course before publishing.

---

Built for submission as **Case Study 5 of the CBPAI Advanced Capstone Project**.
