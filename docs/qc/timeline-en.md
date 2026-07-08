# Hành trình (English)

**Route:** `app/(tabs)/timeline.tsx` → `TimelineLegacyScreen`

<span class="badge badge-en">EN</span> Chỉ khi locale = en.

## Khác biệt so với VI

| | VI (Journey V2) | EN (Legacy) |
|---|-----------------|-------------|
| Layout | Navigator + 7-day timeline | Accordion 40 tuần |
| Data | `journey.json` | `lib/pregnancy-data.ts` |
| Medical alert | Có | **Không** |
| Daily insight | Có | **Không** |

## Test cases

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| TEN-01 | Cài đặt → locale en | Tab Hành trình | Accordion layout (không Journey V2) | ☐ |
| TEN-02 | — | Mở tab | Card tuần hiện tại ở trên cùng | ☐ |
| TEN-03 | — | Auto-scroll | Cuộn tới tuần hiện tại khi focus tab | ☐ |
| TEN-04 | Tuần quá khứ | Expand accordion | Style mờ, nội dung baby + body changes | ☐ |
| TEN-05 | — | Expand/collapse tuần bất kỳ | Animation mượt, không duplicate | ☐ |
| TEN-06 | week 0 edge | Fresh + due date edge | Default tuần 1, không crash | ☐ |

::: tip Chuyển locale
Settings → Ngôn ngữ → en → quay Timeline để verify layout đổi ngay.
:::
