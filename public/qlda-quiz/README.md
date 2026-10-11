# QLDA Quiz

A standalone Vietnamese practice interface with the original English questions and feedback.

## Features

- Chapter 1 (30 questions), Chapter 2 (39), Chapter 3 (39), or all 108 mixed.
- Random question order on every new round; choose all questions, 10, or 20.
- One question per screen. First answer is final; correct choices turn green and wrong choices turn red. Feedback appears immediately, including the correct answer when needed.
- Final score and an option to practice only missed questions.
- Responsive layout, accessible buttons, and letter-key shortcuts.

## Data

The three original CSVs are in `data/`. The page loads them automatically. To update a chapter, replace its CSV and keep the headers `question,ans,feedback,A,B,C,D,E,...`. `ans` must match an option column. Quoted commas, doubled quotes, multiline fields, UTF-8 BOM, and extra option columns are supported. Empty option cells are ignored.

The HTML also embeds the initial 108-question bank as a fallback, so it works if opened directly as a local file. When served online, the CSVs are authoritative. Question and option content is rendered as text.

## Hosting

This directory is deployed from `public/qlda-quiz/` in the existing Astro GitHub Pages repository, via its existing Pages workflow. Open `/qlda-quiz/` on that site. No new dependencies or backend are needed.

To test locally, run `python -m http.server 8000` from this directory and open `http://localhost:8000`.
