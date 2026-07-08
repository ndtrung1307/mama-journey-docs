# Smoke test

<span class="badge badge-critical">Critical</span> Chạy **trước mỗi build** — ~15 phút.

**Profile:** P2 (giữa kỳ) · **Locale:** vi · **Fresh install** hoặc reset

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| SMK-01 | Cài mở app lần đầu | Splash → Onboarding | ☐ |
| SMK-02 | Hoàn tất Onboarding (due date + nickname) | Vào Trang chủ, tab bar 5 icon | ☐ |
| SMK-03 | Trang chủ | Hero tuần + countdown + ít nhất 1 card (milestone/nước) | ☐ |
| SMK-04 | Tab Hành trình | Navigator tuần, nội dung tuần hiện tại load | ☐ |
| SMK-05 | Tab Nhắc nhở | Hero banner + section hiển thị (có thể empty) | ☐ |
| SMK-06 | FAB + → thêm lịch hẹn | Sheet mở, lưu thành công, hiện trong list | ☐ |
| SMK-07 | Tab Ghi chú → tạo entry | Lưu + hiện trong danh sách | ☐ |
| SMK-08 | Ghi nước 250ml | Gauge tăng, có thể thấy baby companion bubble | ☐ |
| SMK-09 | Cài đặt → đổi theme dark | UI chuyển dark mode toàn app | ☐ |
| SMK-10 | Cài đặt → Reset | Confirm → quay Onboarding | ☐ |

## Nếu fail

1. **Dừng** — không chạy QC sâu
2. Ghi Case ID + screenshot
3. Chỉ tiếp tục sau khi fix + build mới

## Sau smoke pass

Tiếp tục QC chi tiết theo tab:

→ [Trang chủ](/qc/home) · [Hành trình](/qc/timeline-vi) · [Nhắc nhở](/qc/reminders)
