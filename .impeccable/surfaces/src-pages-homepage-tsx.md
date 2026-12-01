---
version: 1
slug: "src-pages-homepage-tsx"
primary_target: "src/pages/HomePage.tsx"
related_targets: ["src/components/layout/AppLayout.tsx","src/pages/ModulePage.tsx","src/pages/LearningMapPage.tsx","src/pages/PracticePage.tsx","src/pages/AssessmentPage.tsx","src/pages/GlossaryPage.tsx","src/pages/TeacherModePage.tsx","src/pages/StudentEntryPage.tsx","src/pages/AboutPage.tsx","src/pages/NotFoundPage.tsx"]
---

# Whole-site pixel learning adventure

- **Scope and mode:** Replace the visual identity across the web app. Operate mode for navigation, home, map, practice, assessment, glossary and teacher tools; Read mode inside module lessons. Build in the requested order: home hero, navigation, Modul 1 as the lesson example, then the other routes and shared components.
- **Audience and task:** Grade XII students, mostly on phones, study electrochemistry independently; chemistry teachers use demonstrations in class. Students should see where to continue, understand each lesson step, and complete practice without losing their place.
- **Content and constraints:** Use the existing five modules—redox, voltaic cells and standard potentials, electrolysis, Faraday, and corrosion. Preserve every lesson, formula, potential value, worked answer, quiz item, correct answer, route, and working feature. Retain the name/class profile flow and browser progress; add no account requirement, new scoring rules, or topics absent from the site. Keep scientific notation readable, tables horizontally scrollable on phones, contrast WCAG AA, reduced motion, and a lightweight mobile-first build.
- **Reference:** The user-supplied pixel-art interface image informs craft and texture only. Do not copy its brand, characters, product claims, or cryptocurrency content.

## Direction contract

**THESIS:** Start a focused chemistry quest from a recognizable virtual lab. The home page leads with the student's next lesson and a clear progress path rather than a generic course dashboard.

**OWN-WORLD:** A very dark navy base carries a fine pixel grid and sparse pixel stars. Purple anchors the shell; lime marks electrons, current, and progress; orange marks anode/oxidation; cyan marks cathode/reduction. Pixelify Sans or Silkscreen is reserved for headings and compact labels. Body copy and KaTeX formulas use a crisp sans/math stack. Components use stepped pixel corners and hard, unblurred shadows. Original mascots and lab imagery are inline SVG or CSS; no external image assets or heavy libraries.

**STORY:** A student sees the next level, enters a lesson, follows its existing steps, and gets clear quiz feedback. Existing local progress and results supply badges and progress bars; visuals introduce no new point rules, gates, answers, or persistence behavior. Teachers retain their demonstration routes and controls.

**FIRST VIEWPORT:** The home hero pairs a two-tone, two-line heading and short unchanged product promise with a compact original pixel lab scene. The primary action names the next lesson. On mobile the copy and illustration stack; progress and the standard navigation stay easy to find. The first five modules follow in curriculum order, with the current lesson visibly marked.

**FORM:** Pinned whole by the user's brief; `seed: none (pinned)`. User's exact direction: “bergaraya pixel art retro seperti gim 8-bit/16-bit modern, dengan nuansa ‘petualangan belajar’”; first-surface scene: “pemandangan pixel art laboratorium (tabung reaksi, sel volta, kabel, bola lampu) dengan cahaya tipis dan gerak lembut.”

**FINISH:** unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
