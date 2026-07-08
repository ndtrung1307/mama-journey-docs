# Week Edit Checklist

Use this checklist every time you transform or update one week in `data/groupByWeek`.

---

## Before you write

- [ ] Read [EDITORIAL_CORE.md](/editorial/editorial-core) (or rely on Cursor rule if active).
- [ ] Read [DATA_SCHEMA_V2.md](/editorial/data-schema-v2) for JSON and milestone rules.
- [ ] Open `data/groupByWeek/week-{N-1}/journey.json` — note nutrition topic, baby themes, **openings, metaphors, rhetorical devices, weekly rhythm**.
- [ ] Skim `week-{N-2}/journey.json` if available — avoid repeating narrative patterns across consecutive weeks.
- [ ] Plan **weekly development rhythm** before drafting days — see [Weekly development rhythm](/editorial/editorial-core#weekly-development-rhythm-dailyroutine).
- [ ] Open `data/groupByWeek/week-{N}/journey.json` — **keep V2 medical facts** unless correcting an error.
- [ ] If week {N} is a **milestone week**, read the matching block in `lib/pregnancy-data-vi-new.ts` for `linkedSystemTaskId`, `keyword`, `id` only — do not copy prose.

### Milestone weeks

5, 6, 8, 11, 12, 13, 18, 19, 20, 22, 24, 30, 32, 35, 36

### Pre-conception weeks (1–3)

Apply [Pre-conception weeks (1–2)](/editorial/editorial-core#pre-conception-weeks-12) for weeks 1–2.

For **weeks 3–4**, apply [Gestational narrative frame](/editorial/editorial-core#gestational-narrative-frame-weeks-34) and [Three-layer content model](/editorial/editorial-core#three-layer-content-model):

- [ ] Anchor LMP once in `weekSummary` — not in every daily card.
- [ ] `babyMystery` = gestational story with wonder + visual image (not defensive disclaimers).
- [ ] Uncertainty / test timing / failure paths → `faq.json` only.
- [ ] Gold template: `week-03/journey.json`.

---

## Evidence lookup (before writing claims)

Search repo **before** drafting nutrition, fitness, medical, or babyMystery text. If no supporting ref exists, do not include the claim.

| If you are writing… | Search first |
|---------------------|--------------|
| Nutrition focus card | `data/supplements.json`, adjacent weeks in `data/groupByWeek/` |
| Supplement / mineral advice | `data/supplements.json` — use matching `id` (e.g. `supp-iodine`) |
| Baby mystery (week 4+) | Prior weeks in `data/groupByWeek/`, NHS/WHO references in `evidence` |
| Baby mystery (weeks 1–3) | `faq.json` for the same week — gestational narrative frame |
| Medical alert (milestone) | `lib/db/seeds/system-tasks.json` + `lib/focus/medical-alert.ts` |
| Medical / symptom context | `faq.json`, existing `evidence` in adjacent weeks |

After lookup:

- [ ] Add `evidence` (and `sources` if used) on each focus card with a medical or nutrition claim.
- [ ] Add `evidence` on each `babyMystery` in `dailyRoutine`.
- [ ] Set `rationale` honestly: `guideline` if from trusted medical source; `editorial_progression` if chosen for week variety; `editorial_ux` for partner tips.
- [ ] No claim without at least one `dataRefs` entry or `sources` entry.

---

## Focus cards

- [ ] **weekSummary** — 2–4 sentences; big picture only; no nutrition/fitness/partner/medical/baby facts.
- [ ] **nutrition** — WHY → food example → suggestion; not generic "ăn cân bằng"; **`evidence` required**.
- [ ] **fitness** — solves this week's discomfort; includes safety note if needed; **`evidence` required**.
- [ ] **medicalAlert** — reminder + why + action; calm framing; no "kết quả an toàn"; **`evidence` required**.
- [ ] **partnerTip** — one concrete mission bố can do today; `evidence.rationale: editorial_ux` if non-medical.
- [ ] Milestone week: `id`, `keyword`, `linkedSystemTaskId`, `completionFallback` present and correct.

---

## Daily routine (×7)

- [ ] **Weekly arc planned first** — one continuous developmental thread, not seven isolated wow facts (see [Weekly development rhythm](/editorial/editorial-core#weekly-development-rhythm-dailyroutine)).
- [ ] Each day has `dayNumber`, `title`, `babyMystery`, `momTip`, `category`.
- [ ] **One wow per `babyMystery`** — do not stack multiple milestones in one card.
- [ ] **7 different baby mystery themes** (not 7× growth/size).
- [ ] **7 different storytelling openings** for babyMystery — no recurring rhetorical template; readers should not notice a pattern (see [Baby mystery](/editorial/editorial-core#baby-mystery-daily)).
- [ ] Each **babyMystery** has `evidence` (weeks 1–3: FAQ/NHS; week 4+: milestones or other ref).
- [ ] **Mom tips** start with empathy; no commanding "Hãy…".
- [ ] **Mom tip ↔ babyMystery:** same-day connection — today's action inspired by today's milestone; subtle, not forced (see [Mom tip](/editorial/editorial-core#mom-tip-daily)).
- [ ] **Mom tips match the real stage** — timely for week N; no habits/precautions that belong to later weeks (see [Mom tip](/editorial/editorial-core#mom-tip-daily)).
- [ ] **Mom tips** stay present-focused — no "Nếu chưa mang thai…", no reassuring about outcomes not yet knowable (see [EDITORIAL_CORE](/editorial/editorial-core#do-not-introduce-unnecessary-anxiety)).
- [ ] **Closing day (day 7):** celebrate body's work this week; emotional transition — **do not** recap/list organs from Days 1–6; leave outcome questions to `faq.json`.
- [ ] **Day 6:** forward motion (continuous growth, next layer) — **no recap loop** of tim/não/nhau already covered.
- [ ] Mom tips cover varied themes — not 7× rest/water/exercise.
- [ ] No duplicate ideas across weekSummary, focus cards, and daily tips.

---

## FAQ

- [ ] Review `faq.json` for the same week.
- [ ] Answers consistent with journey medical framing.
- [ ] Every FAQ has `sources`; no Flo as sole medical source.
- [ ] Journey does not repeat FAQ Q&A verbatim.

---

## Quality scan

- [ ] **Three layers:** narrative warm in journey; accuracy in `evidence`; uncertainty in FAQ — not collapsed into defensive prose.
- [ ] **Gestational narrative (weeks 3–4):** LMP anchor once in weekSummary; natural story in daily cards; no repeated *có thể* / *nếu thụ tinh*.
- [ ] **Mother's timeline:** no negative outcomes she cannot know; no failure reassurance in journey.
- [ ] **Every day feels new:** 7 different themes, openings, and mom-tip actions — not 7× "still early" / "completely normal".
- [ ] **Weekly rhythm:** reader feels *con lớn thêm một bước* — not *học thêm một fact*; Days 6–7 do not recap earlier themes.
- [ ] **Pattern evolution:** voice matches Mama; openings/metaphors/devices differ from weeks N−1 and N−2.
- [ ] **Hook variety:** no canned opening (*Điều kỳ diệu là*, *Ít ai biết*, *Nếu có thể*) more than 1–2× per week.
- [ ] **Metaphor budget:** max 2–3 strong `như…` / `giống…` in `weekSummary` + all `babyMystery`.
- [ ] **Companion test:** would a mother say "I can't wait for tomorrow" — not "I read a medical guideline"?
- [ ] Limit overused words: phát triển, hoàn thiện, có thể, thường, bình thường, duy trì, tiếp tục…
- [ ] Conversational Vietnamese — not textbook, not AI rhythm.
- [ ] `week` field matches folder name.
- [ ] Valid JSON.

---

## After edit

- [ ] Summarize changes (sections touched, milestone fields added, overlap fixes).
- [ ] Gold reference: `week-01/journey.json` (cycle, weeks 1–2); `week-03/journey.json` (early gestational narrative, weeks 3–4); `week-12/journey.json` (fetal + milestone).

---

## Prompt template

```
@editorial/week-edit-checklist
@editorial/editorial-core
@editorial/data-schema-v2
@data/supplements.json
@data/groupByWeek/week-{N}/journey.json
@data/groupByWeek/week-{N-1}/journey.json

Transform week {N} per editorial V3. Keep V2 medical facts. Add linkedSystemTaskId + completionFallback if milestone week.
Look up evidence before every claim; add evidence fields per DATA_SCHEMA_V2.
For milestone weeks only: reference lib/pregnancy-data-vi-new.ts week {N} block for task mechanics — do not copy V1 prose.
```
