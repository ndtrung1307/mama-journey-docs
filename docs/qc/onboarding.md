# Onboarding

**Route:** `app/onboarding.tsx`

Thiết lập lần đầu: due date hoặc LMP, nickname, tên đồng hành.

```mermaid
flowchart LR
  W[Welcome] --> M[Chọn phương thức]
  M --> D[Due date]
  M --> L[LMP]
  D --> S[Tóm tắt tuần]
  L --> S
  S --> H[Trang chủ]
```

## Test cases

| ID | Tiên quyết | Bước | Kết quả mong đợi | Pass |
|----|------------|------|------------------|:----:|
| ONB-01 | Fresh install | Tap Bắt đầu | Sang bước chọn phương thức | ☐ |
| ONB-02 | Bước chọn ngày | Thử chọn due date &lt; hôm nay | Không chọn được (clamp min) | ☐ |
| ONB-03 | Bước chọn ngày | Thử due date &gt; hôm nay + 280 ngày | Không chọn được (clamp max) | ☐ |
| ONB-04 | Chọn LMP | Thử LMP &gt; hôm nay | Không chọn được | ☐ |
| ONB-05 | iOS | Chọn ngày → tap Lưu | Picker đóng, ngày hiển thị | ☐ |
| ONB-06 | Android | Chọn ngày | Picker tự đóng sau chọn | ☐ |
| ONB-07 | Bỏ trống nickname | Tiếp tục | Tóm tắt dùng tên mặc định cho bé | ☐ |
| ONB-08 | Nhập partner name | Hoàn tất onboarding | Lưu partner name (chỉ ở đây) | ☐ |
| ONB-09 | Bước tóm tắt | Tap Mở Trang chủ | `isOnboarded=true`, không quay lại onboarding | ☐ |

::: warning Lưu ý QC
Partner name **không có UI sửa** trong Cài đặt — chỉ verify tại onboarding và export summary.
:::
