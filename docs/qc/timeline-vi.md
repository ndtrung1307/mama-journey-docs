# Hành trình (Tiếng Việt)

**Route:** `app/(tabs)/timeline.tsx` → `JourneyViScreen`

<span class="badge badge-vi">VI</span> Chỉ khi locale = vi.

## Cấu trúc màn

```mermaid
flowchart TB
  N[Week Navigator] --> S[Tóm tắt tuần]
  S --> G[Growth card]
  G --> F[Focus accordion]
  F --> T[Timeline 7 ngày]
  T --> P[Partner tip]
```

## Navigator tuần

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| JRN-01 | Tap prev/next | Tuần đổi 1↔40, nội dung cập nhật | ☐ |
| JRN-02 | Mở week picker → chọn tuần 10 | Jump đúng tuần 10 | ☐ |
| JRN-03 | Đang xem tuần khác | Tap "Về tuần hiện tại" | Reset về tuần thai hiện tại | ☐ |
| JRN-04 | Rời tab rồi quay lại | Focus tab | Reset về tuần hiện tại | ☐ |

## Nội dung tuần

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| JRN-05 | Tuần 1–7 | Xem growth card | Có thể ẩn nếu không comparison | ☐ |
| JRN-06 | Tuần có focusCards | Mở accordion Dinh dưỡng / Vận động / Y khoa | Nội dung expand/collapse | ☐ |
| JRN-07 | Tuần có medicalAlert | Accordion Y khoa | Medical alert hiển thị trong accordion | ☐ |
| JRN-08 | Tuần có partnerTip | Cuộn xuống | Partner share card hiện | ☐ |

## Timeline 7 ngày

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| JRN-09 | Tuần hiện tại | Tap từng ngày | Insight card đổi theo ngày | ☐ |
| JRN-10 | Tuần tương lai | Xem ngày future | Label future, style mờ | ☐ |
| JRN-11 | Đổi tuần | Chọn ngày A → đổi tuần | `selectedDay` reset | ☐ |
| JRN-12 | Tuần không có data | Navigate tới | Placeholder, không crash | ☐ |

## Data source

Nội dung load từ `data/groupByWeek/week-XX/journey.json`.

Verify tuần **22** làm mẫu: có `dailyRoutine`, `focusCards`, `medicalAlert`.
