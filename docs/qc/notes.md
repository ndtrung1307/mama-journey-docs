# Ghi chú

**Route:** `app/(tabs)/notes.tsx` → `NotesScreen`

Nhật ký thai kỳ — 6 loại entry, search, filter thời gian.

## Loại entry

| Loại | Key |
|------|-----|
| Triệu chứng | `symptom` |
| Cảm xúc | `emotion` |
| Câu hỏi | `question` |
| Cột mốc | `milestone` |
| Lịch hẹn | `appointment` |
| Chung | `general` |

## Test cases

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| NOTE-01 | FAB → chọn loại → viết → lưu | Entry hiện trong list, nhóm theo tháng | ☐ |
| NOTE-02 | Content trống | Không lưu được | ☐ |
| NOTE-03 | Tap entry | Editor mở preload, sửa + lưu OK | ☐ |
| NOTE-04 | Delete entry | Confirm → biến mất | ☐ |
| NOTE-05 | Search keyword | List filter đúng title/content | ☐ |
| NOTE-06 | Filter loại symptom | Chỉ hiện symptom | ☐ |
| NOTE-07 | Filter this_week | Chỉ entry trong tuần calendar | ☐ |
| NOTE-08 | Filter không khớp | Empty "no results" | ☐ |

## Metadata tự động

Khi lưu entry, verify (trong editor hoặc export):
- `pregnancyWeek` khớp tuần thai hiện tại
- `trimester` đúng (T1 ≤12, T2 ≤27, T3 còn lại)

::: tip Migration
App migrate notes legacy → journal entries (v6). Fresh install không cần test migration.
:::
