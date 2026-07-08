# Nhắc nhở

**Route:** `app/(tabs)/reminders.tsx` → `RemindersScreen`

## Kiến trúc

```mermaid
flowchart TB
  H[Hero Banner] --> T[Lịch hôm nay]
  T --> U[Upcoming events]
  U --> K[Tracking: nước + thuốc]
  FAB[FAB +] --> A[Add Reminder Sheet]
  A --> S[Supplement Setup]
```

## Hero banner

| ID | Tiên quyết | Kết quả mong đợi | Pass |
|----|------------|------------------|:----:|
| REM-01 | Chưa setup supplement | State onboarding + CTA setup | ☐ |
| REM-02 | Có nhắc missed | Banner missed + CTA uống/đánh dấu | ☐ |
| REM-03 | Tất cả done hôm nay | State all completed | ☐ |
| REM-04 | Không có gì hôm nay | Empty day state | ☐ |

Hero cập nhật mỗi ~30s và khi app active.

## Lịch hôm nay

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| REM-05 | Toggle hoàn thành supplement | Trạng thái lưu | ☐ |
| REM-06 | Qua giờ nhắc | Auto-miss supplement | ☐ |
| REM-07 | Iron + calcium cùng khung giờ | Banner xung đột sắt–canxi | ☐ |
| REM-08 | Edit/delete appointment | Sheet preload, xóa khỏi list | ☐ |

## Thêm lịch hẹn (FAB +)

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| REM-09 | Tap FAB + | Sheet create mode mở | ☐ |
| REM-10 | Chọn ngày &lt; hôm nay | Không chọn được | ☐ |
| REM-11 | Lưu appointment doctor | Hiện Home upcoming + Reminders | ☐ |

## Supplement setup

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| REM-12 | Setup từ catalog | Product active + giờ nhắc | ☐ |
| REM-13 | Search catalog | Kết quả filter đúng | ☐ |
| REM-14 | Stop product | Reminders product biến mất | ☐ |

## Upcoming

| ID | Tiên quyết | Kết quả mong đợi | Pass |
|----|------------|------------------|:----:|
| REM-15 | Có event tương lai | Nhóm Today/Tomorrow/Upcoming | ☐ |
| REM-16 | "Xem tất cả" | Sheet full list mở | ☐ |
