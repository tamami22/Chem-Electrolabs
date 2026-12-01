# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: Grade XII high school chemistry students studying electrochemistry independently, mostly on smartphones.
- Secondary: chemistry teachers demonstrating electrochemistry in class.

## Product Purpose

Chem-ElectroLabs teaches electrochemistry through connected macroscopic, submicroscopic, and symbolic representations. Success means students can understand and apply redox, voltaic cells, electrolysis, Faraday's laws, and corrosion concepts through guided modules and practice.

## Positioning

The product combines interactive chemistry explanations, simulations, practice, and quizzes so students and teachers can explore electrochemical processes without relying on a physical chemistry lab.

## Operating Context

Students use the Indonesian-language site for self-guided learning on phones or laptops. Teachers use its interactive materials for classroom demonstrations. Student progress is stored in the browser; the student-facing profile uses name and class without requiring an email account.

## Capabilities and Constraints

- Preserve the existing five learning modules, learning map, voltaic-cell and electrolysis simulations, practice, quizzes, assessment, glossary, teacher mode, and progress tools.
- Keep existing lesson content, formulas, standard-potential values, worked answers, quiz questions, and correct answers unchanged.
- Keep progress local to the browser and retain the existing student name/class entry flow.
- Keep the interface mobile-first and lightweight; do not add an external image dependency or heavy UI library.
- The site's current chemistry content is authoritative; do not add topics that are not present in the modules.

## Brand Commitments

- Product name: Chem-ElectroLabs.
- Interface language: Indonesian.
- The user explicitly requests a modern 8/16-bit pixel-art learning-adventure visual world; detailed visual constraints live in `.impeccable/surfaces/src-pages-homepage-tsx.md`.

## Evidence on Hand

- `PRD.md` documents the curriculum, product workflows, accessibility, and local progress requirements.
- `src/content/modul-1.json` through `src/content/modul-5.json` contain the learning material.
- `src/data/standard-potentials.json`, `src/data/salts.json`, and `src/content/quizzes.json` contain scientific data and assessment content.
- The user supplied a pixel-art interface reference image. It is a visual reference only; do not reproduce its brand, characters, or cryptocurrency content.
- No testimonials, customer claims, or performance measurements were supplied; do not invent any.

## Product Principles

- Preserve scientific accuracy and existing learning outcomes.
- Connect observable phenomena, particle behavior, and chemical notation.
- Keep learning tasks clear on small screens and usable in a classroom.
- Make progress and feedback understandable without relying on color alone.
- Preserve the existing feature set while changing its visual presentation.

## Accessibility & Inclusion

- Meet WCAG AA contrast expectations.
- Support keyboard operation, readable formulas and charges, and reduced-motion preferences.
- Keep touch targets comfortable on phones and text legible at enlarged sizes.
