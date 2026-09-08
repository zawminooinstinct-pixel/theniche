# Learn content pipeline

The `/learn` quiz content lives in **`scripts/authored/<LEVEL>.json`** (one file per
CEFR level). These are the editable source of truth. `src/data/quiz-data.json` is
**generated** — never hand-edit it.

## Shape

```jsonc
{
  "code": "B1",
  "name": "B1 — Intermediate",
  "parts": [
    {
      "num": 1,
      "title": "Present Perfect Tense",
      "questions": [
        {
          "q": "Complete: 'I ___ this film before.'",
          "options": ["'ve seen", "saw", "see", "'m seeing"],
          "correct": 0,          // index into options; author with the answer FIRST
          "explanation": "One short sentence shown after the learner answers."
        }
        // ... exactly 10 questions
      ]
    }
    // ... exactly 10 parts
  ]
}
```

Conventions:
- 6 levels (A1 A2 B1 B2 C1 C2), 10 parts each, 10 questions each = 600.
- British English. Practice/study style (questions teach; every one has an `explanation`).
- **Author the correct answer as `options[0]` with `"correct": 0`.** The app shuffles
  option order per attempt, so the stored order doesn't matter to players — keeping the
  answer first just makes the JSON and the review docs easy to scan.
- Keep distractors roughly the same length and specificity as the correct answer, so
  "pick the longest option" is never a viable strategy.
- Optional `"passage": "..."` on a part renders a reading passage above the questions.
  Not used yet — reading parts are out of scope for v1.

## Commands (run from `project/`)

```bash
npm run learn:apply B1     # splice authored/B1.json into src/data/quiz-data.json
npm run check:quiz         # validate the generated file (gates on hard errors)
npm run learn:review B1 > docs/learn-review/B1-review.md   # regenerate a review doc
```

Typical loop: edit `authored/<L>.json` → `learn:apply <L>` → `check:quiz` →
`learn:review <L>` → eyeball the doc → `npm run build`.
