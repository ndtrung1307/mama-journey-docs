# Thông báo

Local push — không server. Code: `lib/notifications/`.

## Loại thông báo

| Loại | Trigger | Tap → |
|------|---------|-------|
| Nước uống | Wake–bedtime window | Home, scroll hydration |
| Daily insight | Theo rhythm | Home, scroll daily_insight |
| Supplement | Giờ nhắc product | Tab Nhắc nhở |
| Follow-up | +30 phút nếu chưa uống | Tab Nhắc nhở |

## Test cases

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| NOT-01 | notificationsEnabled=true | Grant permission | Schedule không lỗi silent | ☐ |
| NOT-02 | Deny permission | Bật toggle Settings | App không crash | ☐ |
| NOT-03 | — | Tap notification nước | Mở Home + scroll tới hydration | ☐ |
| NOT-04 | locale=vi | Tap daily insight | Mở Home + scroll insight | ☐ |
| NOT-05 | — | Toggle notifications off | Pending notifications cancelled | ☐ |
| NOT-06 | Đổi wake time | Lưu Settings | Reschedule lại | ☐ |
| NOT-07 | Sang ngày mới | Mở app | Reschedule (ngày mới) | ☐ |

::: tip Test nhanh
Giảm wake/bedtime gần giờ hiện tại + đợi 1–2 phút, hoặc dùng Xcode scheduled notification debug.
:::
