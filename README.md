# Mama Journey Docs

Tài liệu **QC / QE** và editorial cho app [Mama Journey](https://github.com/ndtrung1307/mama-journey) (repo app riêng, private).

**Site live:** https://ndtrung1307.github.io/mama-journey-docs/

## Chạy local

```bash
npm install
npm run dev
```

Mở http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Cấu trúc

```
docs/
├── index.md          # Landing
├── qc/               # Checklist QC theo màn hình
├── editorial/        # Nội dung V2 (editorial + schema)
└── deploy/           # TestFlight
```

## Deploy

Push lên `main` → GitHub Actions tự deploy GitHub Pages.

**Lần đầu:** Repo `Settings` → `Pages` → Source: **GitHub Actions**

## App repo

Source code Expo: [ndtrung1307/mama-journey](https://github.com/ndtrung1307/mama-journey)
