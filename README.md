# Stillword — Offline Bible Study

A privacy-first Bible study web app with chapter tracking across all 66 books, a personal study journal, a 30-day reading plan, and a structured **Life of Christ: 90-day study** curriculum for January–March 2027.

## Study curriculum

Each of the 90 lessons presents a date, study topic, Scripture reading and memory-verse reference. Read the passage, reflect on the lesson theme, record personal insights, practical applications and prayers, then mark the lesson complete. Study at your own pace.

The curriculum is integrated into the app and does not require importing supplementary materials.

## Run

Open `index.html` directly to use it locally. For a hosted web experience, deploy it through GitHub Pages. No account, backend API or internet connection is needed for the core functions once the app files are available locally.

## Data and privacy

Reading progress and notes are saved in browser `localStorage` under `stillword.v1`. Export JSON backups periodically and restore them on another device if needed. Data is not automatically synchronized across devices, and browser storage can be erased if site data is cleared.

## GitHub Pages

In repository Settings → Pages, choose Deploy from a branch, then `main` and `/ (root)`. The site URL will be https://thousands-maker.github.io/stillword-bible-study/ once Pages is successfully deployed.

## Bible text

The app includes a Bible chapter tracker, not the complete text of all 1,189 chapters.

## Study Together — Reflect & Reveal

Select **Study together** to choose any of the 90 Life of Christ lessons. Two people can take turns using a single device, answer three guided reflection questions privately, reveal their perspectives, then discuss with follow-up prompts. The app saves only the jointly agreed takeaway and completion status to browser local storage; individual responses stay temporary. This works offline and requires no account. It is a guided discussion, not a quiz or game.

## Session prayers

Each of the 90 Life of Christ curriculum sessions includes an original theme-specific prayer. The same prayer appears in the individual curriculum and at the end of a Study Together conversation. Couples can discuss their own requests and save a shared takeaway. Personal notes and progress stay in local browser storage.

## Reflection journeys — branching questions and read-backs

Open **Home → Begin a reflection** or **More → Reflection journeys**. Choose one of the 90 Scripture sessions, then each person privately chooses from four perspectives. The chosen response leads to a different follow-up and an optional free-text reflection. Once both are done, answers are revealed side by side for discussion.

Both people can opt in to saving their choices, selected follow-ups, written replies and shared takeaway. If saving is unchecked, no responses are kept. Saved entries remain in browser `localStorage` under the existing `stillword.v1` key and are included in manual JSON backups. They are **not uploaded to Supabase**; do not treat this as a cross-device shared archive. The feature provides a locally generated 14- or 30-day read-back: recorded themes, whether first responses matched, excerpts from notes, and a reflective follow-up. It does not make AI or psychological assessments, and does not send notifications or run analysis while the app is closed.

The site includes an offline service worker for its static assets and uses network-first updates with cached fallbacks after the first successful visit.
