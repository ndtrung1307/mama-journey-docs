# Cài đặt

**Route:** `app/(tabs)/settings.tsx` → `SettingsScreen`

## Test cases

| ID | Bước | Kết quả mong đợi | Pass |
|----|------|------------------|:----:|
| SET-01 | Sửa due date → Lưu | Toàn app recalc tuần thai | ☐ |
| SET-02 | Sửa baby nickname | Hero + copy đổi nickname | ☐ |
| SET-03 | Đổi locale vi → en | Timeline chuyển legacy EN | ☐ |
| SET-04 | Đổi locale en → vi | Timeline chuyển Journey V2 | ☐ |
| SET-05 | Theme auto / light / dark | UI đổi tương ứng | ☐ |
| SET-06 | Toggle notifications off | Hủy schedule local push | ☐ |
| SET-07 | Đổi wake/bedtime | Reschedule notification nước + insight | ☐ |
| SET-08 | Export summary | Share sheet mở file .txt | ☐ |
| SET-09 | Reset → confirm | Onboarding lại, journal/reminders/water cleared | ☐ |
| SET-10 | Sau reset | Verify supplement store | ☐ |

## Ma trận locale

| Hạng mục | vi | en |
|----------|:--:|:--:|
| Journey V2 timeline | ✓ | ✗ |
| Timeline legacy | ✗ | ✓ |
| Daily insight Home | ✓ | ✗ |
| Medical alert | ✓ | ✗ |

## Reset — verify kỹ

::: warning SET-09 / SET-10
Sau reset, kiểm tra:
- Journal trống
- Reminders trống  
- Nước = 0
- **Supplement products** có persist không? (known gap — ghi bug nếu không clear)
:::

Partner name: **không có UI sửa** trong Settings.
