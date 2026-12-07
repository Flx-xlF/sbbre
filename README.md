# SBB Immobilien Explained: Trilingual Corporate Story, GEO Architecture & Governance

[![Live Overview (DE)](https://img.shields.io/badge/Live_Demo-DE_Übersicht-EB0000?style=flat-square&logo=github)](https://flx-xlf.github.io/sbbre/de/)
[![Live Overview (FR)](https://img.shields.io/badge/Live_Demo-FR_Aperçu-18181B?style=flat-square)](https://flx-xlf.github.io/sbbre/fr/)
[![Live Overview (IT)](https://img.shields.io/badge/Live_Demo-IT_Panoramica-18181B?style=flat-square)](https://flx-xlf.github.io/sbbre/it/)

* **Live Demo (DE / FR / IT):** [https://flx-xlf.github.io/sbbre/de/](https://flx-xlf.github.io/sbbre/de/) · [FR](https://flx-xlf.github.io/sbbre/fr/) · [IT](https://flx-xlf.github.io/sbbre/it/)
* **Repository:** [https://github.com/Flx-xlF/sbbre](https://github.com/Flx-xlF/sbbre)

---

## The Challenge: Explaining Regulated Public-Infrastructure Real Estate

Public-infrastructure real estate sits at the intersection of federal law, rail operations, municipal planning, and long-term financing. When complex mechanisms—such as why rail operations take priority, how proceeds remain in the rail system, or how public approval procedures work—are scattered across legal texts and annual reports, both human readers and AI answer engines struggle to piece together a coherent picture.

**SBB Immobilien Explained** structures these mechanisms into a single, plain-spoken, source-backed trilingual narrative (`DE` / `FR` / `IT`) designed for both human comprehension and **GEO (Generative Engine Optimization)**.

---

## Architecture: One Story Arc, Eight Deep-Dives, Twelve FAQs

The site is organized into three complementary layers:

1. **6-Stage Story Arc (`Overview`):** Walks readers step-by-step through how SBB Immobilien works around a railway site—from historical origins and legal mandate to station operations, area development, and financial flows.
2. **8 Standalone Deep-Dive Chapters (`Vertiefungskapitel`):** Dedicated pages (`01`–`08`) with interactive visual diagrams, orientation questions, and attributed sources for readers who want to examine a specific mechanism in detail.
3. **12-Item FAQ Hub & Glossary:** Direct, answer-first responses to recurring public questions—filterable by topic—paired with a 12-term glossary and 18 canonical legal and reporting sources.

---

## Editorial & Technical Governance

Rather than relying on manual copy-pasting across three languages, the project enforces strict structural and linguistic parity via an automated governance linter (`npm run lint` / `npm run release-check`):

* **Trilingual Parity (`DE` / `FR` / `IT`):** Ensures all 8 modules, 12 FAQs, 12 glossary terms, and 18 sources stay synchronized across `modules-de.json`, `modules-fr.json`, and `modules-it.json`.
* **Swiss Language & GEO Guardrails:** Enforces `de-CH` conventions (`ss` instead of `ß`), blocks spaced dashes, and prevents flat negative FAQ openings so passages remain self-contained, accurate, and ready for citation.
* **Zero-Framework Static Build:** Compiles cleanly into static HTML/CSS/JS (`dist/`) with fast load times and no runtime framework overhead.

---

## Navigating the Experience (DE / FR / IT)

| Section | Focus |
| :--- | :--- |
| **`6-Stage Story Arc`** | High-level narrative connecting land origins, rail priority, urban development, and financial mechanisms around a railway site. |
| **`8 Vertiefungskapitel`** | Standalone deep-dive pages (`01`–`08`) with interactive diagrams, orientation questions, and source attributions. |
| **`12 Häufige Fragen (FAQ)`** | Category-filtered, answer-first responses to recurring questions on ownership, rail priority, public procedures, and proceeds. |
| **`Glossar & Quellen`** | 12 canonical terminology definitions and 18 primary legal/reporting references. |
