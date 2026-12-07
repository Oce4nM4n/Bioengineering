# Source Material Manifest — 27020 Bioengineering (DTU, Autumn 2026)

**Compiled:** 2026-12-01
**Scope:** every file in `/Users/ayushman/02-Resources/Bioengineering/Content` (root).
**Rule:** every file was opened and inspected, not merely listed. Text was extracted with
`pdftotext -layout`; every page of every PDF/PPTX was additionally rendered to PNG with
`pdftoppm`/`soffice` so that diagrams, graphs and tables could be read visually.

## 1. Master inventory

| # | File | Format | Module | Doc type | Pages | Text extract | Visually inspected | Notes / problems |
|---|---|---|---|---|---|---|---|---|
| 1 | `BIO1_with_comments - Copy.pdf` | PDF (slides) | **BIO1** | Lecture slides | 78 | Partial — 10 225 chars; the slides are **raster images**, so text extraction recovers only page numbers | ✅ all 78 pages rendered to PNG | Slide text is in the image layer only. OCR not needed: page images were read visually. |
| 2 | `BIO_02.pdf` | PDF (slides) | **BIO2** | Lecture slides | 94 | Full — 104 748 chars | ✅ all 94 pages rendered | Some slides embed figures; text layer is complete and reliable. |
| 3 | `BIO03.pdf` | PDF (slides) | **BIO3** | Lecture slides | 68 | Full — 108 983 chars | ✅ all 68 pages rendered | Title: *"BIO 3: Proteins"*, 27020 Interdisciplinary bioengineering. |
| 4 | `BIO04.pptx` | PPTX | **BIO4** | Lecture slides | 88 slides | Full via `ppt/slides/slideN.xml` | ✅ converted → PDF → 88 PNGs | Title: *"BIO 4: An engineering perspective on evolution and ecology"*, Prof. Alexander K. Buell. |
| 5 | `BIO5-microbes-fall2026.pptx` | PPTX | **BIO5** | Lecture slides | 77 slides | Full via XML | ✅ converted → PDF → 77 PNGs | Title slide says *"Bioengineering 27020. BIO6 … The role of microorganisms …"*, Prof. Lars Behrendt. **Numbering conflict — see §3.** |
| 6 | `BIO6 - AI and big data in biology_2026_Fall.pdf` | PDF (slides) | **BIO6** | Lecture slides | 117 | Partial — 37 973 chars (many image-only slides) | ✅ all 117 pages rendered | Title: *"BIO: M06 - AI and big data in biology"*, Timothy Jenkins, Center for Antibody Technologies. |
| 7 | `Exercises_BIO1_Autumn2026.pdf` | PDF | **BIO1** | Exercise sheet | 5 | Full — 7 965 chars | ✅ all 5 pages | 20 numbered quiz items (BIO1-01…BIO1-13 + parts). |
| 8 | `Exercises_BIO2_Autumn2026.pdf` | PDF | **BIO2** | Exercise sheet | 5 | Full — 9 365 chars | ✅ all 5 pages | Quiz items BIO2-01…BIO2-18; appendix = RNA codon table. |
| 9 | `Exercises_BIO3_Autumn2026.pdf` | PDF | **BIO3** | Exercise sheet | 6 | Full — 12 272 chars | ✅ all 6 pages | Quiz items BIO3-01…BIO3-20. |
| 10 | `Exercises_BIO5_Microbiology_Autumn2026.pdf` | PDF | **BIO5** | Exercise sheet | 4 | Full — 6 297 chars | ✅ all 4 pages | Quiz items BIO5-01…BIO5-20. |
| 11 | `BIO1_exam_questions.pdf` | PDF | **BIO1** | Exam question list | 1 | Full | ✅ | "List of possible exam problems from BIO1", 31.8.2026. |
| 12 | `BIO2_exam_questions.pdf` | PDF | **BIO2** | Exam question list | 2 | Full | ✅ | "List of possible exam problems from BIO2", 7.9.2026. |
| 13 | `BIO3_exam_questions.pdf` | PDF | **BIO3** | Exam question list | 2 | Full | ✅ | "List of possible exam problems from BIO3", 14.9.2026. |
| 14 | `BIO4_exam_questions.pdf` | PDF | **BIO4** | Exam question list | 1 | Full | ✅ | "List of possible exam problems from BIO4", 21.9.2026. |
| 15 | `List of possible exam questions from microbiology on 27020.docx` | DOCX | **BIO5** | Exam question list | 1 | Full via `word/document.xml` | ✅ | 17 microbiology questions. Header note: *"The actual exam questions are not going to be the same, word for word."* |
| 16 | `List_exam_questions_BIO5.pdf` | PDF | **BIO6** ⚠ | Exam question list | 2 | Full — 2 046 chars | ✅ | **Filename is wrong.** Header says *"BIO 05 - AI and big data in biology"* but the content is 16 AI/ML questions (AlphaFold, transformers, diffusion). Belongs to BIO6 — see §3. |
| 17 | `Bioengineering_Blueprint.pdf` | PDF | *course-level* | Course blueprint | 15 | **None** — image-only PDF (15 chars total) | ✅ all 15 pages rendered | Administrative/course-overview document, not module content. Content read from page images. |
| 18 | `27020 Bioengineering instructions project work Spring 2026.pdf` | PDF | *course-level* | Project instructions | 3 | Full — 6 889 chars | ✅ all 3 pages | Project-work logistics; not examinable module content. |

### Extraction artefacts kept on disk (not deliverables)
- `.work/txt/*.txt` — `pdftotext -layout` output for every PDF.
- `.work/txt/_pptx_slides.txt` — slide text for both PPTX decks.
- `.work/render/{bio1,bio2,bio3,bio6,blueprint,project,ex1,ex2,ex3,ex5}/p-*.png` — page images.
- `.work/render/decks/{bio4,bio5}/p-*.png` — deck page images (via LibreOffice → PDF → PNG; 88 and 77 pages).

## 2. Gaps in the source material (recorded, not worked around)

| Gap | Consequence | Mitigation used in the platform |
|---|---|---|
| **No exercise sheet for BIO4** (evolution & ecology) | The BIO4 exam list says *"These are covered in the exercises"*, but no BIO4 exercise file exists in the workspace. | BIO4 gets worked examples **derived from the exam list's stated quantitative skill** (the genetic-code / mutation-effect task) and from lecture material, and the missing exercise set is documented on the BIO4 site and in this manifest. |
| **No exercise sheet for BIO6** (AI & big data) | Same situation. | BIO6 is a multiple-choice, concept-oriented module; its practice material is built from the 16 documented exam questions. |
| **BIO1 slides are raster images** | No machine-readable text. | All 78 pages were rendered and read visually; topic extraction is complete. |
| **BIO6 slides partly image-only** (37 973 chars over 117 pages) | ~1/3 of the deck has no text layer. | All 117 pages rendered and read visually. |
| **`Bioengineering_Blueprint.pdf` has no text layer** | Same. | All 15 pages read visually. |
| **`List_exam_questions_BIO5.pdf` misnamed** | Module attribution ambiguity. | Resolved as BIO6 — see §3. Flagged on both the BIO5 and BIO6 sites. |
| **PPTX → PDF via LibreOffice** can shift fonts slightly | Minor rendering differences vs. PowerPoint. | Text was extracted from the **original PPTX XML**, so no text loss; page images are only used for diagrams. |

## 3. Module-numbering conflict (BIO5 ↔ BIO6) and its resolution

Evidence found:

| Artefact | Says | About |
|---|---|---|
| `BIO5-microbes-fall2026.pptx` (filename) | BIO5 | Microbiology |
| `Exercises_BIO5_Microbiology_Autumn2026.pdf` (filename) | BIO5 | Microbiology |
| `List of possible exam questions from microbiology…docx` | — | Microbiology |
| `BIO5-microbes…pptx` **slide 1** | *"BIO6 … The role of microorganisms…"* | Microbiology |
| `BIO6 - AI and big data in biology_2026_Fall.pdf` (filename) | BIO6 | AI & big data |
| same PDF **title slide** | *"BIO: M06 - AI and big data in biology"* | AI & big data |
| `List_exam_questions_BIO5.pdf` (filename) | BIO5 | — |
| same PDF **header + content** | *"BIO 05 - AI and big data in biology"*, 16 AI/ML questions | AI & big data |

**Resolution adopted:** two distinct modules exist and both are built.

- **BIO5 = Microbiology** — follows the file naming of *both* microbiology artefacts
  (slides + exercises) and the dedicated microbiology exam list.
- **BIO6 = AI and big data in biology** — follows the *content* of the AI lecture PDF
  (title slide `M06`, filename `BIO6`) and the AI exam-question PDF.

The conflicting signals are: the microbiology deck's own title slide says "BIO6" (an error
inside the deck, since every other microbiology artefact says BIO5), and the AI exam-question
PDF's *header* says "BIO 05" while its *filename* says BIO5 but its *content* is AI. The
tie-break used is **artefact-set coherence**: microbiology has slides + exercises + exam list
all agreeing on BIO5, whereas AI has lecture + exam list agreeing on BIO6 in substance.

This ambiguity is displayed on the BIO5 and BIO6 sites (a short "module numbering note") so a
reader who saw the original slides is not misled. It is recorded here as an open issue.

## 4. Non-module material

- **`Bioengineering_Blueprint.pdf`** — the course blueprint: participating departments, study
  lines (MIM1–MIM4), and the project structure. Used only for the landing page's course
  context and the project-work section; it is **not** examinable module content.
- **`27020 Bioengineering instructions project work Spring 2026.pdf`** — project logistics
  (deadlines, deliverables). Same treatment.

## 5. What is *not* in the workspace

No BIO1–BIO6 worked-solution documents, no answer keys, no DTU Learn quiz exports, no textbook,
no video, and no prior website code. Everything on the platform is therefore derived from the
artefacts listed above, and every worked example is **original** (as required) rather than copied
from an answer key.
