# IDOLY Mobile Prototype

Front-end prototype của IDOLY, triển khai bằng React Native 0.88, Expo SDK 58 và TypeScript. Ứng dụng chỉ dùng mock data/local state; chưa có backend, database, đăng nhập hoặc thanh toán thật.

> Visual status: **not validated**. Figma node `428:12419` đã được cung cấp nhưng chưa lấy được design context/screenshot/assets trong phiên Kiro hiện tại.

## Yêu cầu

- Node.js 22.13 trở lên
- npm
- Điện thoại Android 7 trở lên
- Expo Go bản tương thích Expo SDK 58
- Máy tính và điện thoại dùng cùng mạng, hoặc dùng tunnel

ADB/Android Studio không bắt buộc khi chạy bằng Expo Go.

## Chạy trên Android thật

```bash
npm install
npm start
```

1. Cài Expo Go trên điện thoại Android.
2. Quét mã QR trong terminal bằng Expo Go.
3. Nếu LAN không kết nối được, chạy `npx expo start --tunnel` rồi quét lại.

`npm run android` chỉ tự mở target Android khi máy có emulator hoặc ADB được cấu hình. Với điện thoại dùng QR, `npm start` là đủ.

## Kiểm tra chất lượng

```bash
npm run lint
npm run typecheck
npm test
npm run check
```

## Phạm vi hiện tại

- Foundation: Expo Router, design tokens, font Plus Jakarta Sans/Be Vietnam Pro, Zustand và AsyncStorage schema v1.
- Bottom navigation: Trang chủ, Khám phá, Thông báo, Hồ sơ.
- Slice 1: Khám phá → Creator Profile → Community.
- Search/clear, category filter, follow/unfollow, join Community, leave confirmation và identity switch.
- Edge states: không có kết quả, Creator không có Community, thiếu Fan identity, local action error contract và route không hợp lệ.
- Ranking và Creator Dashboard mới là semantic placeholder có guard/context; chưa phải feature hoàn chỉnh.

## Dữ liệu và persistence

AsyncStorage key: `idoly-prototype-v1`.

Chỉ persist:

- `activeIdentityId`
- trạng thái follow
- trạng thái tham gia Community

Mọi dữ liệu đều là fixture hư cấu. Nút **Đặt lại dữ liệu demo** ở tab Hồ sơ khôi phục trạng thái ban đầu.

## Cấu trúc chính

```text
src/app/                 Expo Router routes
src/components/          UI theo domain
src/content/             Content keys tiếng Việt
src/data/                Mock fixtures
src/domain/              TypeScript domain types
src/features/            Pure feature logic
src/store/               Zustand store/selectors
src/theme/               Design tokens
src/utils/               Format/search helpers
```

Đặc tả nguồn nằm tại `../docs/codegen/`.
