# pharmania-personality-quiz-mvp

Pharmania personality quiz MVP built with Vite + React.

## What changed

- Replaced the old mascot-first dosage form quiz with a cleaner Hall of Apothecary MVP
- Added a real onboarding flow
- Rebuilt scoring with weighted primary/secondary answers and deterministic tie-breaking
- Added a result page that can export a 1080 x 1920 share card for IG Story workflows

## Where the design team should work

- Quiz content and personality copy: `src/data/quizData.js`
- App flow and screen composition: `src/App.jsx`
- Styling tokens and layout system: `src/styles.css`
- Result scoring: `src/lib/scoring.js`
- Story card export: `src/lib/shareCard.js`

## Commands

```bash
npm install --cache .npm-cache
npm run dev
npm run build
```
