# Tổng quan QC

Tài liệu này giúp team **verify từng tính năng** trước khi release. Mỗi test case có ID cố định để gắn bug report.

## Quy ước

| Ký hiệu | Ý nghĩa |
|---------|---------|
| <span class="badge badge-vi">VI</span> | Chỉ áp dụng locale tiếng Việt |
| <span class="badge badge-en">EN</span> | Chỉ áp dụng locale English |
| <span class="badge badge-ios">iOS</span> | Cần build native (không Expo Go) |
| <span class="badge badge-critical">Critical</span> | Bắt buộc pass trước release |

**Cột Pass:** tick `☐` → `☑` khi verify OK.

## Luồng QC đề xuất

```mermaid
flowchart LR
  A[Setup] --> B[Smoke 15 phút]
  B --> C{Pass?}
  C -->|Không| D[Báo lỗi + block release]
  C -->|Có| E[QC theo tab]
  E --> F[Regression tuần biên]
  F --> G[Sign-off]
```

## Phạm vi 5 tab

| Tab | File QC | Số case ~ |
|-----|---------|-----------|
| Onboarding | [onboarding](/qc/onboarding) | 8 |
| Trang chủ | [home](/qc/home) | 18 |
| Hành trình VI | [timeline-vi](/qc/timeline-vi) | 12 |
| Hành trình EN | [timeline-en](/qc/timeline-en) | 6 |
| Nhắc nhở | [reminders](/qc/reminders) | 14 |
| Ghi chú | [notes](/qc/notes) | 8 |
| Cài đặt | [settings](/qc/settings) | 10 |
| Thông báo | [notifications](/qc/notifications) | 7 |
| iOS Widget | [widget](/qc/widget) | 5 |

## Báo lỗi

Khi fail, ghi theo template:

```
Case ID: HOME-05-02
Build: 1.0.0 (build 123)
Device: iPhone 15 / iOS 18.2
Locale: vi | Tuần thai: 22
Steps: [tóm tắt]
Expected: [theo bảng QC]
Actual: [mô tả + screenshot]
```

## Known gaps (cần lưu ý khi QC)

::: warning Chưa có UI
- `DailyHabitsCard` — code có, **không render** trên Trang chủ
- Partner name — chỉ nhập ở Onboarding, **không sửa** trong Settings
:::

::: info Phân nhánh locale
- **vi:** Journey V2, Daily Insight, Medical Alert
- **en:** Timeline legacy accordion — **không** có Daily Hub / Medical Alert
:::
