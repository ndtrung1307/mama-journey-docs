# Trang chủ

**Route:** `app/(tabs)/index.tsx` → `HomeDashboard`

<span class="badge badge-vi">VI</span> Một số section chỉ hiện khi locale = vi.

## Sơ đồ sections

```mermaid
flowchart TB
  H[HomeDashboard] --> A[Hero tuần + countdown]
  H --> B[Insight hôm nay]
  H --> C[Dinh dưỡng giai đoạn]
  H --> D[Cảnh báo y khoa]
  H --> E[Milestone tuần]
  H --> F[Nước uống]
  H --> G[Sự kiện sắp tới]
  H --> I[Tam cá nguyệt + tuần còn lại]

  B -.->|locale=en| X[Ẩn]
  D -.->|locale=en| X
```

## Hero & countdown

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| HOME-01 | Profile P1 (tuần 1–7) | Mở Trang chủ | Hint sớm, không có growth chi tiết | ☐ |
| HOME-02 | Profile P4 (ngày lẻ) | Xem hero | Hiển thị `Tuần X+Y` đúng | ☐ |
| HOME-03 | Profile P3 (cuối kỳ) | Xem countdown | `daysUntil = 0` nếu quá hạn | ☐ |
| HOME-04 | Có babyNickname | Mở hero | Copy dùng nickname bé | ☐ |

## Insight hôm nay

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| HOME-05 | locale=vi, tuần có dailyRoutine | Mở Trang chủ | Section insight + card nội dung | ☐ |
| HOME-06 | locale=en | Mở Trang chủ | **Không** thấy section insight | ☐ |

## Cảnh báo y khoa

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| HOME-07 | locale=vi, tuần có screening task | Xem medical alert | Mode **action**: nút đánh dấu xong | ☐ |
| HOME-08 | Sau HOME-07 | Tap đánh dấu xong | Chuyển **fallback/info**, optimistic UI | ☐ |
| HOME-09 | locale=en | Mở Trang chủ | Medical alert **ẩn** | ☐ |
| HOME-10 | tasks đang load | Mở Trang chủ | Section ẩn tạm (không flash sai) | ☐ |

### Ma trận trạng thái Medical Alert

| Mode | Điều kiện | UI |
|------|-----------|-----|
| `action` | Có task screening chưa xong | CTA đánh dấu + link checklist |
| `info` | Không link task | Chỉ đọc |
| `fallback` | Task đã hoàn thành | Copy hoàn tất |

## Milestone & nước

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| HOME-11 | Tuần có weekly tasks | Toggle 1 task | Trạng thái lưu, refresh giữ | ☐ |
| HOME-12 | System task | Long-press → confirm ẩn | Task biến mất khỏi list | ☐ |
| HOME-13 | — | Tap cốc 250ml | Gauge tăng + âm thanh + baby companion ~3.5s | ☐ |
| HOME-14 | Đã ghi nước | Đổi ngày hệ thống (midnight) | Counter nước reset về 0 | ☐ |
| HOME-15 | — | Tap ⚙ nước | Sheet mục tiêu nước mở | ☐ |

## Khác

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| HOME-16 | Có appointment | Xem upcoming card | Preview + link sang Nhắc nhở | ☐ |
| HOME-17 | Không appointment | Xem upcoming | Empty state "Đã xong" | ☐ |
| HOME-18 | — | Xem footer stats | Tam cá nguyệt + tuần còn lại đúng | ☐ |

::: warning Chưa có UI
`DailyHabitsCard` có code nhưng **không mount** — không test daily habits trên Home.
:::
