# RHCSA Academy — V4 Preview (RHEL 10)

Independent Thai learning portal. Not an official Red Hat course. Built from the user's prior V2/V3 training materials, with additional explanations, guided mini-labs, quizzes and original browser simulations. The underlying source content and links should be reviewed for redistribution rights before a public deployment.

## Open locally

Extract the archive and open `index.html` in Chrome or Edge. For full browser features, run `python -m http.server 8080` in the project folder and open http://localhost:8080. No build, dependencies, or backend required. Videos require internet.

## Deploy to GitHub Pages

1. Repository: https://github.com/somkid-s5/rhcsa-academy
2. Source files are committed on `main`; no build is required.
3. Repository Settings → Pages → Deploy from a branch → main / (root) → Save. `.nojekyll` preserves static assets. Expected URL (after successful publishing): `https://somkid-s5.github.io/rhcsa-academy/`.
4. Verify the deployment in Actions, then open the URL and test navigation, quiz, progress and playgrounds.

Official Pages guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Scope and limits

- 35 V3 modules; restored theory and selected diagrams/quizzes from prior portal, with one original mini-practice and question per module.
- Playground is a conceptual simulator, not a real VM. Progress is local, self-reported practice is not auto-grading. JSON import/export supports V3 read status.
- Six scenario exercises preserved from V3; verification shell script is read-only spot checks, not a full grader.
- V3 retains some example paths, service prerequisites and configurations requiring manual checks. The UI suppresses copy for recognized destructive or placeholder commands. This is not a safety guarantee. Use disposable local VMs and snapshots.
- Commands not executed on RHEL 10 in this environment. Official objectives mapping, full technical audit, expanded beginner guided labs, complete grading and timed full exams remain future work. No claim of certification alignment completeness or exam pass guarantee.
- V4 preview uses dependency-free HTML/CSS/JS rather than React/MDX, so it can be deployed with branch-based Pages and opened offline. Content and components are separate source files.

## Sources

- V3: RHCSA_EX200_Interactive_Portal_V3_RHEL10.html (user-provided)
- Prior portal: RHCSA_EX200_Interactive_Master_Portal.html (user-provided)
- Official objectives: https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam
- RHEL 10 documentation: https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/10

## Maintenance

`content/lessons.js` contains lesson data; `src/playgrounds.js` contains reusable interactive models; `src/app.js` handles navigation, progress, and configuration; `assets/diagrams` stores restored SVG references; `scripts/` contains read-only validation. `tests/smoke.py` exercises the browser with local HTTP server and Playwright.

## Validation performed in the authoring environment

- `node --check` on lesson data and application JavaScript; `bash -n` on verification script: passed.
- Chromium inline HTML smoke test: 35 × 4 views, restored SVG image decode, permission/LVM/subnet/service/security and quiz interactions, mobile width: passed, no page errors. The browser disallowed navigation to local HTTP and file URLs (`ERR_BLOCKED_BY_ADMINISTRATOR`), so the inline test used an in-memory storage substitute. Real origin storage, download/import persistence and the deployment URL were not verified. The complete `tests/smoke.py` is supplied for testing on a normal machine.
- No RHEL VM available for validation. This validation was performed before repository publication. GitHub Pages deployment and live URL still require verification.

## V5 Visual Preview

Concept-first lessons for all 35 modules: scenarios, system maps, explanations, command context and troubleshooting. Existing playgrounds are embedded in Beginner Learn views. IBM Plex Sans Thai and JetBrains Mono load via Google Fonts with fallbacks. V4 progress keys remain unchanged. Real RHEL 10 lab verification and pedagogy review remain outstanding.

## V6 Intelligent Visual Preview

All 35 Beginner lessons now use individually ordered narrative blocks with optional SVG diagrams, annotated examples, comparison tables and existing simulations embedded where useful. The LVM visualization is reused from the Space prototype with keyboard/click details. The original lessons, labs, quizzes, rapid mode and progress storage remain intact. SVG artwork is embedded in content/visuals.js; the LVM source is also available under assets/diagrams. This is a preview; browser interaction and RHEL 10 lab validation remain separate requirements.

### V7 incremental chapter upgrade — Chapter 1 (Getting Started With RHEL)

The first RH124 chapter now has an extended beginner narrative, corrected user-space/kernel diagram, six contextual interactive teaching components (OS versus kernel, read-request walkthrough, RAM/cache model, annotated free output, guided read-only inspection, incident), and seven quiz questions. Original quiz index 0 retained. The rest of the 35-module curriculum stays at V6. Sample outputs are illustrative; actual RHEL 10 VM execution and browser E2E validation remain outstanding.

### V7 incremental upgrade — RH124 Chapters 2–5

Expanded command-line semantics, path and inode behavior, offline documentation navigation, and text streams/grep/Vim. Added 14 contextual teaching widgets, additional quizzes (old answer indexes preserved), and read-only or isolated home-directory labs. Existing simulations remain accessible. Tests cover widget registration and pure models; real VM and browser interaction testing remain outstanding.
