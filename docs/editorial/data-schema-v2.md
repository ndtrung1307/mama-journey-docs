# Mama Data Schema V2

Version: 1.2  
TypeScript source of truth: `data/groupByWeek/week-{NN}/journey.json`  
Runtime loader: `lib/pregnancy-data/journey-weeks.ts`  
Legacy backup: `lib/pregnancy-data-vi-new.backup.ts`  
App medical alert resolver: `lib/focus/medical-alert.ts`

---

## File layout

```
data/groupByWeek/week-{NN}/
├── journey.json    # Week journey + focus cards + daily routine
└── faq.json        # FAQ for the week
```

- `{NN}` = zero-padded week number (`01` … `40`).
- `journey.json` field `week` must match the folder number.

---

## `journey.json`

```json
{
  "week": 12,
  "biometrics": {
    "weight": "14 - 15 g",
    "length": "54 - 60 mm",
    "fruitComparison": { "name": "Quả chanh leo" }
  },
  "weekSummary": "…",
  "focusCards": {
    "nutrition": { "title": "…", "content": "…", "evidence": { } },
    "fitness": { "title": "…", "content": "…", "evidence": { } },
    "medicalAlert": { "…": "…", "evidence": { } },
    "partnerTip": { "title": "…", "content": "…", "evidence": { } }
  },
  "dailyRoutine": [
    {
      "dayNumber": 1,
      "title": "…",
      "babyMystery": "…",
      "momTip": "…",
      "category": "biology",
      "evidence": { }
    }
  ]
}
```

### Evidence fields

Every focus card with a **medical, nutrition, or fitness claim** must include `evidence`. Each `babyMystery` must include `evidence`.

```json
{
  "evidence": {
    "sources": ["ACOG", "WHO"],
    "dataRefs": [
      "data/supplements.json#supp-iodine",
      "data/groupByWeek/week-12/journey.json#babyMystery:day=3"
    ],
    "rationale": "editorial_progression",
    "confidence": "high"
  }
}
```

| Field | Required | Notes |
|-------|----------|-------|
| `sources` | recommended | Trusted org names — same style as `faq.json` |
| `dataRefs` | **yes** (if claim is factual) | `file#id` or `file#week=N:category=X` pointer into repo data |
| `rationale` | **yes** | Why this content appears — see values below |
| `confidence` | recommended | `high` \| `medium` \| `low` |

**`rationale` values**

| Value | When to use |
|-------|-------------|
| `guideline` | Directly supported by NHS weekly extract, supplement DB, or clinical guideline |
| `editorial_progression` | Medically valid but **chosen for week variety** (e.g. iodine week 12 while NHS extract lists iron/folate) |
| `fetal_milestone` | Baby development fact with clinical/source backing |
| `system_task` | Medical alert tied to `system-tasks.json` |
| `editorial_ux` | Partner tip or non-clinical UX copy |
| `preconception_cycle` | Weeks 1–3: maternal cycle biology in Baby Mystery (not fetal development) |

**Lookup files** (search before writing):

| Claim type | Primary file |
|------------|--------------|
| Nutrient / supplement | `data/supplements.json` |
| Baby development (week 4+) | Prior weeks in `data/groupByWeek/`, trusted guidelines in `sources` |
| Pre-conception / cycle (weeks 1–3) | `faq.json` for the same week |
| Screening / tasks | `lib/db/seeds/system-tasks.json` |

`evidence` is **editorial metadata** — the app may ignore it at runtime; it exists so humans and AI can audit claims.

### Language certainty

Do not write possible events as certainties. See [EDITORIAL_CORE — Facts, possibilities, and certainties](/editorial/editorial-core#facts-possibilities-and-certainties).

Forbidden in `content` / `babyMystery` / `answer` unless factually true for all readers: `chắc chắn`, `kết quả an toàn`, `hoàn toàn khỏe mạnh`, `sẽ` (for uncertain outcomes), `đã` (for events that may not have occurred).

### Focus cards (`nutrition`, `fitness`, `partnerTip`)

Standard shape: `title`, `content`, optional `evidence`.

### `dailyRoutine`

- Exactly **7 entries**, `dayNumber` 1–7.
- `category` must be one of: `biology` | `nutrition` | `medical` | `sleep` | `fitness` | `mental` | `planning` | `skin`.

### `medicalAlert`

| Field | Required | Notes |
|-------|----------|-------|
| `title` | yes | Short reminder headline |
| `content` | yes | Reminder + why + action; calm framing |
| `isUrgent` | yes | `true` for screening milestones |
| `id` | recommended | Format: `AL-W{week}-{CODE}` e.g. `AL-W12-NT` |
| `keyword` | milestone weeks | Must match `KEYWORD_TO_SYSTEM_TASK` in `medical-alert.ts` |
| `linkedSystemTaskId` | **milestone weeks** | Links to task checklist in app |
| `completionFallback` | **milestone weeks** | Shown after user completes linked task |
| `afterCompletionAlert` | **multi-week milestones** | Shown on later weeks in the same task window after completion (not on completion week) |
| `evidence` | **recommended** | Audit trail; use `rationale: system_task` + `dataRefs` to `system-tasks.json` |

### `completionFallback` rules

- Celebrate completing the **appointment/task**, not medical outcomes.
- **Forbidden phrases:** "kết quả an toàn", "hoàn toàn khỏe mạnh", "xuất sắc" (hype).
- Tone: warm, factual, forward-looking.
- Shown **only on the week** the user marks the linked task done (`target_week` in app DB).

### `afterCompletionAlert` rules (multi-week milestones)

When a system task spans weeks 30–32 (from `system-tasks.json`):

| Viewing week | Task state | Card shown |
|--------------|------------|------------|
| In window | Pending | Primary `medicalAlert` + action button |
| Completion week | Done | `completionFallback` |
| Later weeks in window | Done earlier | `afterCompletionAlert` (week-specific content) |

Weeks without `linkedSystemTaskId` (e.g. W31 Braxton Hicks) are unchanged.

**Template (adapt per week):**

```json
{
  "title": "Mốc sàng lọc tam cá nguyệt đầu đã hoàn thành",
  "content": "Mẹ đã hoàn thành bước sàng lọc quan trọng của tam cá nguyệt đầu. Dù kết quả cần được bác sĩ giải thích đầy đủ, đây vẫn là dấu mốc đáng ghi nhận trên hành trình của hai mẹ con. Mẹ có thể thở phào một chút và chuẩn bị tinh thần cho giai đoạn lớn mạnh phía trước."
}
```

---

## Pre-conception weeks (1–3)

See [EDITORIAL_CORE.md — Pre-conception editorial rule](/editorial/editorial-core#pre-conception-editorial-rule-weeks-13).

- Emotional protagonist = **mother's body** preparing for pregnancy, not the baby.
- `babyMystery` = cycle biology (LMP, endometrium, follicles, hormones).
- Tone = hope **without** implying pregnancy has occurred.
- Use `evidence.rationale: preconception_cycle` for cycle-based Baby Mystery.
- Do **not** describe fetal organ development in weeks 1–2.
- Template: `data/groupByWeek/week-01/journey.json`.

---

## Milestone weeks

These weeks **must** include `linkedSystemTaskId` + `completionFallback` on `medicalAlert`.

| Weeks | `linkedSystemTaskId` | `keyword` | Screening |
|-------|----------------------|-----------|-----------|
| 5, 6, 8 | `sys-wk-002` | `early_pregnancy_confirm` | Early pregnancy confirmation |
| 11, 12, 13 | `sys-wk-003` | `first_trimester_screening` | NT + first-trimester screening |
| 18, 19, 20, 22 | `sys-wk-005` | `anomaly_scan` | Anomaly scan |
| 24 | `sys-wk-006` | `ogtt_test` | OGTT |
| 30, 32 | `sys-wk-008` | `growth_ultrasound` | Growth ultrasound |
| 35, 36 | `sys-wk-011` | `gbs_test` | GBS test |

System task definitions: `lib/db/seeds/system-tasks.json`.

For milestone weeks, reference V1 week block in `lib/pregnancy-data-vi-new.ts` for task IDs and keywords — **rewrite all prose** per [EDITORIAL_CORE.md](/editorial/editorial-core).

---

## `faq.json`

```json
{
  "week": 12,
  "faqs": [
    {
      "id": "faq-week12-01",
      "priority": 1,
      "category": "medical",
      "question": "…",
      "answer": "…",
      "sources": ["NHS", "Tommy's"]
    }
  ]
}
```

| Field | Notes |
|-------|-------|
| `id` | `faq-week{NN}-{seq}` |
| `priority` | 1 = high, 2 = normal |
| `category` | `medical` \| `baby` \| `nutrition` \| `fitness` \| `mental` \| `partner` |
| `sources` | At least one trusted source per FAQ; Flo only for style inspiration |

When journey medical framing changes, review FAQ answers for consistency.

---

## V1 reference policy

| Always read | When editing |
|-------------|--------------|
| V2 `journey.json` + `faq.json` for target week | Every edit |
| V2 `journey.json` for week N−1 | Anti-repetition |
| `EDITORIAL_CORE.md` + this file | Every edit |
| V1 week block in `pregnancy-data-vi-new.ts` | Milestone weeks only (mechanics) |

**Never** paste V1 `content` strings into V2 without editorial rewrite.
