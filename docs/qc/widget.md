# iOS Widget

<span class="badge badge-ios">iOS</span> **Native build only** — không chạy trên Expo Go.

**Code:** `widgets/PregnancyWidget.tsx`, `hooks/useWidgetSync.ts`

## Trạng thái widget

```mermaid
flowchart LR
  A[Chưa onboard] --> P[Placeholder]
  B[Đã onboard] --> W[Tuần + countdown + checklist + reminders]
  B --> T[Tap widget]
  T --> D[Deep link mamajourney://]
```

## Test cases

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| WGT-01 | Chưa onboard | Thêm widget | Placeholder text | ☐ |
| WGT-02 | Đã onboard | Thêm widget Home Screen | Tuần + days until + checklist | ☐ |
| WGT-03 | Có reminders hôm nay | Xem widget | Timeline reminders hiện | ☐ |
| WGT-04 | Toggle task trong app | Đợi sync | Widget checklist cập nhật | ☐ |
| WGT-05 | Tap widget | — | App mở (deep link) | ☐ |

## Setup widget trên device

```bash
npm run widget:check
npm run ios:device   # hoặc TestFlight build
```

Verify entitlements và App Group nếu widget không update.
