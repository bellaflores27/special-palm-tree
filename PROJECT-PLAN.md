# Lash Match AI — Project Plan & Presentation Pack

## 1. Project brief

**Project title:** Lash Match AI: Find the Perfect Eyelash Extensions for Your Eye Shape

**Project type:** Educational, multi-page beauty website

**Audience:** Teenagers, beauty enthusiasts, and people new to lash extensions
**Purpose:** Explain common eye-shape descriptions and lash-extension styles, and provide an approachable, non-clinical starting point for discussing a look with a trained lash professional.

### Goals

- Deliver five clearly connected, mobile-friendly HTML pages.
- Explain six commonly used eye-shape descriptions and seven lash-style terms using accessible language.
- Offer a three-question, client-side quiz that shows an understandable style idea.
- Make styles and shapes easy to find using search and category filters.
- Include useful safety context, source credits, and realistic limitations.
- Run on GitHub Pages with relative project paths and no server-side code or build step.

### Success criteria

- Every page has working primary navigation, a footer, a descriptive title, and the same theme and search controls.
- The eye-shape guide contains six illustrations and a labelled comparison table.
- The lash-style guide contains seven illustrated, filterable cards and lists of benefits.
- Completing the three required quiz questions displays a personalised, keyboard-reachable result and links to the relevant style and shape.
- Search results link to the matching guide entry, and the category filters show the right set of cards.
- Core page content and navigation remain available when JavaScript is unavailable.
- Local CSS, JavaScript, illustrations, and jQuery use paths that work from a GitHub Pages project subdirectory.

## 2. Audience and content approach

Visitors may be exploring extensions for the first time and may not know technical style names. Explain unfamiliar terms in plain language, make preferences and comfort central, and present every style suggestion as something to discuss—not an instruction. Eye-shape names are illustrative descriptions and are not assumed to be exclusive or medically meaningful.

### Safety and accuracy boundaries

- The project is educational and is not medical or professional lash-application advice.
- “Lash Match AI” is a portfolio name; the quiz is a transparent, deterministic JavaScript demo. It does **not** use artificial intelligence, inspect images, or assess suitability.
- Do not claim that a mapping flatters, corrects, or suits everyone with a particular eye shape.
- Encourage consultation with a trained lash professional and appropriate healthcare advice about reactions, sensitivities, and eye symptoms.
- Check external reference links and obtain educator approval before submission.

## 3. Site map

```text
Lash Match AI
├── Home — index.html
│   ├── Introduction to lash extensions
│   ├── Benefits of exploring eye shape and personal preference
│   ├── Illustrated lash-look slideshow
│   ├── Frequently asked questions
│   └── Quiz call to action + beauty-tip dialog
├── Eye Shapes — eye-shapes.html
│   ├── Almond
│   ├── Round
│   ├── Hooded
│   ├── Monolid
│   ├── Downturned
│   ├── Upturned
│   └── Filter controls + comparison table
├── Lash Styles — lash-styles.html
│   ├── Classic
│   ├── Hybrid
│   ├── Volume
│   ├── Wispy
│   ├── Cat eye
│   ├── Doll eye
│   └── Natural set
│       └── Natural / Glam / Volume / Dramatic filters
├── Find Your Match — quiz.html
│   ├── Eye-shape choice
│   ├── Preferred look
│   ├── Desired fullness
│   └── Personalised educational result
└── About & Sources — about.html
    ├── Project purpose and development
    ├── Safety notes
    └── Credits and external references
```

### Main user journeys

1. **Explore:** Home → Eye Shapes → Lash Styles → Quiz.
2. **Search:** Enter “round,” “wispy,” or another term in the site search → select a result → open its guide entry.
3. **Choose:** Answer all three quiz questions → review the style and mapping ideas → follow the relevant style or eye-shape link.
4. **Verify:** Open About & Sources → read the safety context and visit a credited health authority.

## 4. Homepage wireframe (text)

```text
+----------------------------------------------------------------------------+
| [L Lash Match AI]  Home  Eye Shapes  Lash Styles  Quiz  About  [Search] [◐]|
+----------------------------------------------------------------------------+
|                                                                            |
| YOUR EYES, YOUR RULES                 [Framed original illustration of an  |
| A lash look that feels                expressive eye, rose/gold details]     |
| like you.                                                 [Floating note]  |
| Short introduction to the site.                                           |
| [Find your lash match ↗]   Explore eye shapes →                           |
| Small comfort-first reminder.                                              |
|                                                                            |
+----------------------------------------------------------------------------+
| A GOOD PLACE TO BEGIN                                                     |
| So, what are lash extensions?                                              |
| Introductory copy.                                                         |
| [Know your shape] [Explore your options] [Make it personal]                |
+----------------------------------------------------------------------------+
| ILLUSTRATED EDITORIAL PANEL: “Finding a match is about feeling good.”      |
+----------------------------------------------------------------------------+
| SAME EYES. DIFFERENT MOODS.  [←] [→]                                      |
| Illustrated lash-look slide, short caption, and accessible slide dots.     |
+----------------------------------------------------------------------------+
| BEFORE YOU BOOK                     | Keyboard-operable FAQ accordion     |
+----------------------------------------------------------------------------+
| CENTERED QUIZ CALL TO ACTION + OPTIONAL BEAUTY-TIP DIALOG                 |
+----------------------------------------------------------------------------+
| Brand + site navigation + student-project footer                          |
+----------------------------------------------------------------------------+
```

## 5. Design and implementation plan

### Visual system

- **Palette:** Warm off-white backgrounds, deep espresso text, soft rose details, and restrained gold accents; a persistent user-controlled dark theme provides an alternative.
- **Typography:** Playfair Display for editorial headings and DM Sans for navigation and readable body text, with system-font fallbacks.
- **Layout:** Mobile-first CSS; CSS Grid for card collections and page layouts; Flexbox for navigation, buttons, and compact components.
- **Artwork:** Original inline SVG illustrations of eye shapes and style mappings, plus a small local SVG brand mark; artwork is descriptive, not a result guarantee.
- **Interaction:** Small hover/focus transitions, reduced-motion support, smooth in-page scrolling, and labelled controls.

### Technology and organisation

```text
index.html
eye-shapes.html
lash-styles.html
quiz.html
about.html
PROJECT-PLAN.md
css/style.css
js/script.js
js/jquery.js            # Vendored jQuery 3.7.1, with its licence notice
images/eye-mark.svg      # custom vector brand icon
```

The site uses only HTML, CSS, browser JavaScript, and locally served jQuery. There is no package manager, server-side component, tracking, image upload, or account requirement. Google Fonts are an optional external resource; system fonts remain the fallback.

### Quiz rule outline

1. Require one eye-shape answer, one preferred-look answer, and one desired-fullness answer.
2. Combine the preferred-look and fullness choices into a bounded style level.
3. Map that level to a named style and use the eye-shape choice to provide a separate conversation-starter mapping idea.
4. Populate the result as text; link to the corresponding style and eye-shape guide entries.
5. Explain that this is a rule-based style suggestion, not an AI model, suitability assessment, or replacement for a professional consultation.

### Search and jQuery interactions

- The shared header search matches a short vocabulary of eye shapes, style names, and relevant terms, and provides in-page guide links.
- The shape and style guide filters operate on card categories and update their pressed states for assistive technology.
- jQuery powers the FAQ accordion and animated slideshow transitions; the quiz and theme preference use browser JavaScript.
- When a visitor enters a sufficiently long search term while browsing a guide, the cards on that page are also narrowed to matching content.

## 6. Accessibility, privacy, and quality checks

- Use page landmarks, a skip link, one meaningful page-level heading, labelled form groups, and table headers.
- Write descriptive alt text for informative illustrations and empty alt text only for decorative imagery.
- Provide keyboard-visible focus, usable controls, `aria-expanded` and `aria-pressed` states, and a live announcement for quiz results.
- Respect the user's reduced-motion preference and retain readable light/dark palettes.
- Do not collect or transmit form responses, photographs, names, email addresses, or analytics.
- Test each local page link and asset, verify the quiz's empty-form validation and distinct answer combinations, check all filters and search results, navigate the mobile menu by keyboard, and inspect layouts at phone and desktop widths.
- Before submission: confirm cited source links, ask an educator to review content, and test the published GitHub Pages address on a second device.

## 7. GitHub Pages deployment checklist

1. Commit the site at the repository root on the intended publishing branch.
2. In GitHub, open **Settings → Pages**, select the publishing branch, and choose `/(root)` as the source.
3. Save, wait for the Pages deployment, then open the supplied published URL.
4. Check every page and the quiz directly on the published site; confirm CSS, jQuery, and navigation work from the project subdirectory.
5. No leading-slash asset URLs are used, so deployment as a GitHub Pages project site does not accidentally point to the account-level root.
6. Google Fonts require a network connection; the site still has usable system-font fallbacks offline.

## 8. Prompt log examples

**The following are example prompt-log entries for a school submission. They are illustrative prompts, not a record of prompts actually sent. Replace them with genuine prompts and dates if the assignment requires a real process log.**

| Example | Prompt | What the prompt is intended to clarify |
|---|---|---|
| 1 — Plan | “Plan five responsive pages for a lash-extension education site; include the audience, accessibility, navigation, and GitHub Pages constraints.” | Scope and information architecture |
| 2 — Content | “Explain six common eye-shape descriptions without implying that one shape is better or prescribing a lash mapping.” | Inclusive educational tone |
| 3 — Interaction | “Design a three-question client-side lash-style quiz. Make the rules understandable and make clear it is not medical advice or AI image analysis.” | Quiz behaviour and honest limitations |
| 4 — QA | “List practical keyboard, phone-width, asset-path, search, and quiz checks for a static GitHub Pages project.” | Verification and deployment |

## 9. Debugging log examples

**These are example log formats and test scenarios, not claims that a fault occurred or that a test has passed. Record the actual result, browser, and date after personally running each check.**

| Example / scenario | How to investigate | Intended resolution or expected outcome |
|---|---|---|
| A guide filter hides every card | Inspect each card's category data and the selected chip value; verify a card with multiple categories. | Keep whitespace-separated category values and match a selected value exactly; “All styles” restores every card. |
| A search result opens the top of a guide | Click a shape/style search result and check whether its destination ID exists. | Make the result hash and card ID agree, and confirm the browser scrolls to the matching card. |
| The quiz result does not appear on an invalid form | Submit with one or more answers missing; inspect browser validation and the result's hidden state. | Let required form controls block incomplete submissions; show a result only when all three answers are available. |
| A local script or stylesheet fails on GitHub Pages | Open the published site on a phone-width viewport; inspect the browser network panel for asset URLs and HTTP status. | Use paths relative to the project root and republish; verify that the local jQuery file loads before `script.js`. |

## 10. Suggested commit messages

1. `Create responsive beauty guide page structure`
2. `Add eye-shape illustrations and comparison table`
3. `Build filterable lash-style guide cards`
4. `Add accessible lash-matching quiz and recommendations`
5. `Implement jQuery search, FAQ accordion, and slideshow`
6. `Add theme toggle and responsive accessibility polish`
7. `Document project plan, sources, and GitHub Pages deployment`

Each message describes a reviewable unit; split or reorder commits to match the real work performed.

## 11. Presentation talking points (5–6 minutes)

| Time | Talking points / demonstration |
|---|---|
| 0:00–0:35 | Introduce the audience, problem, project name, educational purpose, and comfort-first tone. |
| 0:35–1:20 | Tour the homepage: palette, original eye illustration, introduction, and three paths into the site. |
| 1:20–2:10 | Show the six illustrated eye-shape descriptions and comparison table. Explain that labels are starting points, not rules. |
| 2:10–2:55 | Explore lash-style cards; demonstrate a natural/glam/volume/dramatic filter. Compare classic, hybrid, volume, and mapping names. |
| 2:55–4:00 | Take the quiz live. Choose a shape and different look/fullness answers; show how the style and mapping idea change. Explain that it is deterministic JavaScript, not AI or professional advice. |
| 4:00–4:45 | Demonstrate a site search, mobile menu or dark mode, an FAQ accordion, and the lash-look slideshow. |
| 4:45–5:20 | Visit About & Sources. Point out safety references, original illustrations, accessibility, and privacy choices. |
| 5:20–5:50 | Close with the responsive/static GitHub Pages build, a limitation or next improvement, and the main takeaway: personal comfort comes first. |

**Optional question:** “What would you improve next?” Possible answers: test with a screen reader, independently validate each external source, add educator-reviewed copy, or usability-test the responsive guides with first-time visitors.
