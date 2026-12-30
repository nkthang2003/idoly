# IDOLY

Workspace gồm đặc tả code-generation và ứng dụng mobile React Native/Expo.

## Thư mục

- `docs/codegen/`: nguồn chuẩn về requirement, flow, screen, state và decision.
- `mobile/`: ứng dụng front end dùng mock data/local state.
- `design_doc/`: tài liệu thiết kế nguồn.

## Chạy ứng dụng trên Android thật

```bash
cd mobile
npm install
npm start
```

Mở Expo Go trên điện thoại Android và quét mã QR. Máy tính và điện thoại cần dùng cùng mạng; nếu LAN không hoạt động, chạy:

```bash
npx expo start --tunnel
```

## Trạng thái hiện tại

- Hoàn thành Foundation và lát cắt Khám phá → Creator → Community.
- Có search/filter, follow, join/leave confirmation, Account Switcher và AsyncStorage schema v1.
- `npm run check`, Expo Doctor và Android Metro export đều đạt.
- Chưa có backend, database, authentication hoặc payment thật.
- Figma node `428:12419` đã được ghi nhận nhưng **visual not validated** vì Figma MCP trong phiên hiện tại chưa cung cấp design context/screenshot/assets.

Chi tiết xem `mobile/README.md` và `mobile/docs/slice-1-traceability.md`.
