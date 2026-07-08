# Chuẩn bị QC

## Yêu cầu môi trường

| Hạng mục | Yêu cầu |
|----------|---------|
| App | Build TestFlight hoặc `expo run:ios` / `expo run:android` |
| iOS Widget | <span class="badge badge-ios">iOS</span> Native build, không Expo Go |
| Notifications | Cấp quyền thông báo khi app hỏi |
| Locale mặc định | `vi` (Cài đặt → Ngôn ngữ) |

## Reset dữ liệu sạch

1. Mở **Cài đặt** → cuộn xuống **Reset**
2. Xác nhận → app quay **Onboarding**
3. Verify: journal trống, reminders trống, nước = 0

::: tip Fresh install
Gỡ app + cài lại = reset hoàn toàn (kể cả SQLite tasks seed lại).
:::

## Profile test đề xuất

| Profile | Due date | Mục đích |
|---------|----------|----------|
| **P1 — Đầu thai kỳ** | +280 ngày từ hôm nay | Tuần 1–7, hero hint sớm |
| **P2 — Giữa kỳ** | ~22 tuần còn lại | Medical alert, milestone đầy đủ |
| **P3 — Cuối kỳ** | +14 ngày | Tuần 38–40, daysUntil nhỏ |
| **P4 — Ngày lẻ** | Due date sao cho `Tuần X+Y` (vd. 24+3) | Display week vs content week |

## Thiết bị

| Platform | Ưu tiên |
|----------|---------|
| iOS | iPhone 14/15 simulator + 1 device thật |
| Android | Pixel emulator (nếu support Android) |

## Checklist trước khi test

- [ ] Biết build number đang test
- [ ] Locale = vi (trừ case EN riêng)
- [ ] Notification permission đã xử lý (grant hoặc deny có chủ đích)
- [ ] Screenshot tool sẵn sàng (Cmd+S simulator)

## Chạy docs local

```bash
npm install
npm run dev
```

Trang QC có search — gõ ID case (vd. `HOME-05`) để nhảy nhanh.
