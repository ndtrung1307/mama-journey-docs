# Deploy MamaJourney lên TestFlight

Hướng dẫn đưa bản iOS production lên TestFlight cho dự án **MamaJourney** (Expo SDK 56).

> **Khuyến nghị:** Dùng **EAS Build + EAS Submit** (build trên cloud, không cần commit thư mục `ios/`).  
> Phương án build local bằng Xcode nằm ở [Phụ lục B](#phụ-lục-b--build-local-bằng-xcode).

---

## Tổng quan quy trình

```
Chuẩn bị Apple Developer
        ↓
Cài EAS CLI + đăng nhập Expo
        ↓
Tạo eas.json (lần đầu)
        ↓
Tăng version / buildNumber trong app.json
        ↓
eas build --platform ios
        ↓
eas submit --platform ios
        ↓
App Store Connect → TestFlight → thêm tester
```

---

## 1. Điều kiện tiên quyết

### Tài khoản & công cụ

| Yêu cầu | Ghi chú |
|---------|---------|
| **Apple Developer Program** (trả phí $99/năm) | Bắt buộc cho TestFlight. Personal Team (Apple ID miễn phí) **không** upload được TestFlight. |
| Tài khoản [Expo](https://expo.dev) | Dùng cho EAS Build |
| Node.js + npm | Đã có trong repo |
| Xcode 26+ (Swift 6.2+) | Chỉ cần nếu build local; EAS dùng image cloud tương ứng |

### Thông tin app hiện tại

Lấy từ `app.json`:

| Trường | Giá trị |
|--------|---------|
| Bundle ID (app chính) | `com.ryannguyen.mama-journey` |
| Apple Team ID | `C7XJURYH9V` |
| App Group (widget) | `group.com.ryannguyen.mama-journey` |
| Widget extension | `com.ryannguyen.mama-journey.ExpoWidgetsTarget` |
| Version | `expo.version` (vd. `1.1.0`) |
| Build number iOS | `expo.ios.buildNumber` (vd. `2`) |

---

## 2. Thiết lập Apple Developer (một lần)

Đăng nhập [developer.apple.com](https://developer.apple.com) → **Certificates, Identifiers & Profiles**.

### 2.1. Tạo App Group

1. **Identifiers** → **App Groups** → **+**
2. Identifier: `group.com.ryannguyen.mama-journey`
3. Mô tả: `MamaJourney Widget Data`

### 2.2. Đăng ký App ID — app chính

1. **Identifiers** → **App IDs** → **+** → App
2. Bundle ID: `com.ryannguyen.mama-journey`
3. Bật capabilities:
   - **App Groups** → chọn `group.com.ryannguyen.mama-journey`
   - **Push Notifications** (app dùng `expo-notifications`)

### 2.3. Đăng ký App ID — widget extension

1. Tạo App ID thứ hai (hoặc kiểm tra sau lần prebuild đầu tiên)
2. Bundle ID thường là: `com.ryannguyen.mama-journey.ExpoWidgetsTarget`
3. Bật **App Groups** → cùng group `group.com.ryannguyen.mama-journey`

### 2.4. App Store Connect

1. Vào [appstoreconnect.apple.com](https://appstoreconnect.apple.com)
2. **My Apps** → **+** → **New App**
3. Platform: iOS  
   Bundle ID: `com.ryannguyen.mama-journey`  
   SKU: tùy chọn (vd. `mama-journey-ios`)

EAS có thể tự tạo app trên App Store Connect khi submit lần đầu, nhưng tạo sẵn giúp kiểm soát metadata dễ hơn.

---

## 3. Thiết lập EAS (một lần)

### 3.1. Cài EAS CLI

```bash
npm install -g eas-cli
```

### 3.2. Đăng nhập Expo

```bash
eas login
```

### 3.3. Liên kết project với Expo

Từ thư mục gốc repo:

```bash
eas init
```

Lệnh này tạo project trên expo.dev và ghi `extra.eas.projectId` vào `app.json` (nếu chưa có).

### 3.4. Tạo `eas.json`

Tạo file `eas.json` ở thư mục gốc:

```json
{
  "cli": {
    "version": ">= 16.0.0",
    "appVersionSource": "local"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "preview": {
      "distribution": "internal",
      "ios": {
        "simulator": false
      }
    },
    "production": {
      "ios": {
        "autoIncrement": "buildNumber"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleTeamId": "C7XJURYH9V"
      }
    }
  }
}
```

Giải thích nhanh:

- **`appVersionSource: "local"`** — version lấy từ `app.json`, không tự động ghi đè trên cloud.
- **`production.autoIncrement`** — EAS tự tăng `buildNumber` mỗi lần build (tránh trùng build trên App Store Connect).
- **`preview`** — bản internal (Ad Hoc / internal distribution), không lên TestFlight công khai.

### 3.5. Credentials (chứng chỉ ký)

Lần build đầu, EAS hỏi cách quản lý credentials:

```bash
eas credentials
```

Chọn **Let EAS handle credentials** (khuyến nghị). EAS tạo Distribution Certificate + Provisioning Profile cho cả app chính và widget extension.

> Nếu build lỗi liên quan App Groups, kiểm tra lại mục [2. Thiết lập Apple Developer](#2-thiết-lập-apple-developer-một-lần) và chạy `npm run widget:check` sau khi prebuild local.

---

## 4. Trước mỗi lần release

### 4.1. Tăng version

Sửa `app.json`:

```json
{
  "expo": {
    "version": "1.2.0",
    "ios": {
      "buildNumber": "3"
    }
  }
}
```

Quy ước:

- **`version`** — version hiển thị cho user (vd. `1.2.0`). Tăng khi có thay đổi tính năng đáng kể.
- **`buildNumber`** — số build nội bộ. **Bắt buộc tăng** mỗi lần upload lên App Store Connect (hoặc bật `autoIncrement` trong `eas.json`).

Đồng bộ `package.json` → `"version"` nếu muốn nhất quán.

### 4.2. Đảm bảo widget dùng App Groups (không dùng Personal Team patch)

Script `ios-personal-team-patch.sh` **chỉ dành cho dev trên device với Apple ID miễn phí**. Không dùng cho TestFlight.

```bash
npm run widget:enable
```

Kiểm tra:

```bash
npm run widget:check
```

Kết quả mong đợi: `✅ App Groups entitlements: group.com.ryannguyen.mama-journey`

### 4.3. Commit code

Đảm bảo branch release sạch, dependencies đã cài:

```bash
npm ci
```

Thư mục `ios/` **không cần** commit (đã nằm trong `.gitignore`). EAS chạy `expo prebuild` trên cloud.

---

## 5. Build production

```bash
eas build --platform ios --profile production
```

Theo dõi tiến trình trên terminal hoặc [expo.dev](https://expo.dev) → project → **Builds**.

Thời gian build thường **15–30 phút** (lần đầu có thể lâu hơn do setup credentials).

Khi xong, EAS trả link tải file `.ipa`.

### Build thử nội bộ (không TestFlight)

```bash
eas build --platform ios --profile preview
```

Dùng để cài trực tiếp lên device đã đăng ký UDID (internal distribution).

---

## 6. Submit lên App Store Connect / TestFlight

### Cách 1 — Submit ngay sau build (khuyến nghị)

```bash
eas build --platform ios --profile production --auto-submit
```

### Cách 2 — Submit build đã có

```bash
eas submit --platform ios --profile production
```

Chọn build vừa tạo từ danh sách, hoặc chỉ định:

```bash
eas submit --platform ios --latest
```

Lần đầu submit, EAS có thể hỏi:

- **Apple ID** (email developer)
- **App-specific password** ([tạo tại appleid.apple.com](https://appleid.apple.com) → Sign-In and Security → App-Specific Passwords)
- **ASC App ID** — chọn app `MamaJourney` trên App Store Connect

### Sau khi upload

1. Vào **App Store Connect** → app **MamaJourney** → **TestFlight**
2. Build mới xuất hiện với trạng thái **Processing** (5–30 phút)
3. Khi xong, Apple có thể yêu cầu **Export Compliance**:
   - App không dùng mã hóa đặc biệt → chọn **No** (hoặc cấu hình `ITSAppUsesNonExemptEncryption: false` trong `infoPlist` nếu muốn tự động)
4. Thêm **Internal Testers** (thành viên team ASC) hoặc **External Testers** (cần Beta App Review lần đầu)

---

## 7. Mời tester trên TestFlight

### Internal testing (tối đa 100 người trong team ASC)

1. TestFlight → **Internal Testing** → **+** nhóm
2. Thêm build + chọn tester (email phải có trong Users and Access của ASC)

### External testing

1. TestFlight → **External Testing** → tạo nhóm
2. Điền **What to Test** (ghi chú cho tester)
3. Gửi Beta App Review (lần đầu mỗi version lớn có thể mất 24–48h)

Tester cài app qua app **TestFlight** trên iPhone.

---

## 8. Checklist nhanh mỗi lần deploy

- [ ] `version` / `buildNumber` đã tăng trong `app.json`
- [ ] `npm run widget:check` pass (App Groups bật)
- [ ] Không áp dụng `ios-personal-team-patch.sh apply`
- [ ] `eas build --platform ios --profile production` thành công
- [ ] `eas submit` thành công
- [ ] Build trên TestFlight hết trạng thái Processing
- [ ] Đã test: onboarding, nhắc nhở push, widget, hydration, journey

---

## 9. Xử lý sự cố thường gặp

### Build fail — App Groups / entitlements

- Kiểm tra App Group và App IDs trên developer.apple.com (mục 2).
- Chạy prebuild local để debug:

  ```bash
  npx expo prebuild --platform ios --clean
  npm run widget:enable
  npm run widget:check
  ```

### Submit fail — bundle version trùng

- Tăng `expo.ios.buildNumber` trong `app.json`, hoặc dùng `autoIncrement` trong `eas.json`, rồi build lại.

### Widget không sync trên bản TestFlight

- App Group phải khớp `group.com.ryannguyen.mama-journey` trên cả app chính và extension.
- Mở app chính ít nhất một lần (hoàn thành onboarding) trước khi thêm widget.
- Xóa widget cũ trên Home Screen → thêm lại.

### Push notification không hoạt động trên TestFlight

- Bật **Push Notifications** capability cho App ID.
- EAS credentials phải có APNs key/certificate (EAS thường tự tạo khi cấu hình `expo-notifications`).
- User phải cấp quyền notification trong app.

### Lỗi Swift / Xcode version

Expo SDK 56 cần **Swift 6.2+** (Xcode 26+). Script dev `scripts/ios-xcode-env.sh` đã xử lý khi build local. EAS image mặc định cho SDK 56 tương thích — nếu cần chỉ định image:

```json
"production": {
  "ios": {
    "image": "latest"
  }
}
```

---

## Phụ lục A — Script npm liên quan iOS

| Lệnh | Mục đích |
|------|----------|
| `npm run widget:enable` | Khôi phục App Groups entitlements (bắt buộc trước release) |
| `npm run widget:check` | Kiểm tra cấu hình widget |
| `npm run ios:device:personal` | **Chỉ dev** — gỡ App Groups cho Personal Team |
| `npm run ios:fix-entitlements` | Patch Xcode project sau khi đổi entitlements |

---

## Phụ lục B — Build local bằng Xcode

Chỉ dùng khi cần debug native hoặc không muốn EAS.

```bash
npm ci
npx expo prebuild --platform ios --clean
npm run widget:enable
npm run ios:fix-entitlements
open ios/MamaJourney.xcworkspace
```

Trong Xcode:

1. Chọn target **MamaJourney** → **Signing & Capabilities**
   - Team: `C7XJURYH9V`
   - Bundle Identifier: `com.ryannguyen.mama-journey`
   - Bật **App Groups** + **Push Notifications**
2. Lặp lại cho target **ExpoWidgetsTarget**
3. Scheme: **MamaJourney** → **Any iOS Device (arm64)**
4. **Product** → **Archive**
5. **Distribute App** → **App Store Connect** → **Upload**

> Archive local đòi hỏi Distribution Certificate và Provisioning Profile hợp lệ trên máy. EAS đơn giản hóa bước này.

---

## Tài liệu tham khảo

- [EAS Build — iOS](https://docs.expo.dev/build/setup/)
- [EAS Submit — iOS](https://docs.expo.dev/submit/ios/)
- [Expo SDK 56](https://docs.expo.dev/versions/v56.0.0/)
- [TestFlight — Apple Developer](https://developer.apple.com/testflight/)
