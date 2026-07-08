---
layout: home

hero:
  name: Mama Journey
  text: Docs & QC
  tagline: Tài liệu sản phẩm trực quan — đồng hành thai kỳ từ tuần 1 đến 40
  image:
    src: /hero-blob.svg
    alt: Mama
  actions:
    - theme: brand
      text: Bắt đầu QC
      link: /qc/
    - theme: alt
      text: Smoke test
      link: /qc/smoke-test

features:
  - icon: 🏠
    title: Trang chủ
    details: Hero tuần thai, insight hàng ngày, cảnh báo y khoa, milestone, nước uống — checklist chi tiết cho QC.
    link: /qc/home
  - icon: 🗓️
    title: Hành trình
    details: Journey V2 (tiếng Việt) và Timeline legacy (English). Verify navigator, focus accordion, timeline 7 ngày.
    link: /qc/timeline-vi
  - icon: 🔔
    title: Nhắc nhở
    details: Thuốc bổ sung, lịch hẹn, hero banner theo ngữ cảnh, xung đột sắt–canxi.
    link: /qc/reminders
  - icon: 📝
    title: Ghi chú
    details: Nhật ký 6 loại, tìm kiếm, lọc thời gian, metadata tuần thai tự động.
    link: /qc/notes
  - icon: ⚙️
    title: Cài đặt
    details: Due date, locale vi/en, theme, thông báo, export, reset app.
    link: /qc/settings
  - icon: 📋
    title: Nội dung V2
    details: Editorial core, schema dữ liệu tuần, checklist biên tập cho team content.
    link: /editorial/editorial-core
---

## Cấu trúc app

```mermaid
flowchart TB
  subgraph entry [Khởi động]
    A[Index Gate] --> B{Đã onboard?}
    B -->|Không| C[Onboarding]
    B -->|Có| D[5 Tab chính]
    C --> D
  end

  subgraph tabs [Tab bar]
    D --> H[Trang chủ]
    D --> T[Hành trình]
    D --> R[Nhắc nhở]
    D --> N[Ghi chú]
    D --> S[Cài đặt]
  end

  subgraph data [Dữ liệu]
    J[journey.json] --> H
    J --> T
    DB[(SQLite tasks)] --> H
    AS[(AsyncStorage)] --> R
    AS --> N
  end
```

## Dành cho ai?

| Vai trò | Bắt đầu từ |
|---------|------------|
| **QC / QA** | [Smoke test](/qc/smoke-test) → checklist từng tab |
| **Product** | [Tổng quan QC](/qc/) → luồng người dùng |
| **Content** | [Editorial Core](/editorial/editorial-core) |
| **DevOps** | [TestFlight](/deploy/testflight) |

::: tip Repo app
Source code Expo: [ndtrung1307/mama-journey](https://github.com/ndtrung1307/mama-journey) (private)
:::
