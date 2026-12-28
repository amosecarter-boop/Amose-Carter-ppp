[README.md](https://github.com/user-attachments/files/36917189/README.md)
# FolioSort Enterprise

FolioSort is a browser-based CV extraction and recruitment review workspace. Document parsing, OCR, sorting, and local persistence run in the user's browser. Online synchronization is optional and requires running the included API service.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+
- A modern Chromium, Firefox, or Safari browser

## Install and run offline/local mode

```bash
npm install
npm run dev
```

Open the Vite URL shown in the terminal. Candidate records and original document bytes are saved in IndexedDB on that browser/device. Use Dashboard → Export backup to create a portable JSON backup. Browser storage can be cleared by the user or browser; export backups regularly.

## Build the browser application

```bash
npm run lint
npm run build
npm run preview
```

The static site output is in `dist/`. It can be hosted on an internal web server or static web host. A static site is not an online multi-user system by itself; use the API service below for optional synchronization.

## English and Amharic OCR

The OCR language selector supports `eng`, `amh`, and `eng+amh`. Tesseract language models are not bundled because they are large files with separate distribution/licensing considerations. For online OCR, Tesseract may retrieve traineddata from its configured default source. For genuinely offline OCR:

1. Obtain the official Tesseract traineddata files for English (`eng`) and Amharic (`amh`).
2. Place them in `public/tessdata/`.
3. Copy the matching Tesseract worker script and core WASM assets from the installed Tesseract packages into `public/tesseract/`. Keep the full set of core variants required by your target browsers.
4. Copy `.env.example` to `.env` and set the three `VITE_TESSERACT_*` paths plus `VITE_TESSDATA_PATH` to those local assets.
5. Build again with `npm run build`.
6. Disconnect the network and test representative scanned CVs; OCR quality depends on scan quality, font, layout, and language model.

The interface language toggle translates the navigation and key dashboard text. It does not automatically translate extracted CV content or all labels in every existing screen.

## Optional online API

The API provides per-account registration/login and candidate backup synchronization. It stores data files under `data/` by default.

```bash
cp .env.example .env
# Generate a strong secret, e.g. with: openssl rand -hex 32
# Set FOLIOSORT_SESSION_SECRET in .env to that value.
npm run api
```

For local development, the Vite dev server proxies `/api` to `http://localhost:4174`. In production, serve the static `dist/` application and proxy `/api/*` to the API process through an HTTPS reverse proxy. Set `FOLIOSORT_SESSION_SECRET` to a unique random value of at least 32 characters. Keep the `data/` directory private, restrict filesystem permissions, back it up securely, and monitor disk capacity.

**Security and operational limitations:** This API is a starter single-node service, not a hardened enterprise identity platform. It has email/password accounts, scrypt password hashes, expiring signed sessions, basic per-process login throttling, request-size limits, and per-account data files. It does not yet provide administrator-managed roles, MFA, account recovery, audit exports, database transactions across multiple servers, encryption-at-rest key management, malware scanning, or automated retention/deletion policies. Do not expose it directly to the public internet without HTTPS, firewalling, backups, monitoring, and a security review. Online sync transmits CVs and candidate data; use it only with appropriate authority and consent.

## Candidate workflow and data

Candidate profile inspection includes a recruitment stage (received, review, shortlisted, interview, selected, rejected) and recruiter notes. Treat notes and decisions as employment records. Use job-related, consistently applied criteria and human review; do not rank candidates using protected or sensitive personal characteristics.

## Data backup and deletion

- Dashboard → Export backup creates a JSON backup including original document bytes.
- Dashboard → Delete local data permanently clears this browser's local candidate store after confirmation.
- Online records are separate and are not removed by clearing browser storage. Manage and back up the API data directory separately.
- Avoid sending backup files through untrusted channels: they contain CVs and personal information.

## Scripts

- `npm run dev` – Vite development server
- `npm run lint` – TypeScript type check
- `npm run build` – production build
- `npm run preview` – preview the production build
- `npm run api` – start the optional online API
- `npm test` – type check and production build

## Recruitment workflow

The Vacancies workspace supports creating, closing, reopening, and deleting job openings. Each vacancy can store a department, location, role summary, and comma-separated job-related screening keywords. Selecting **Screen candidates** applies those keywords to the existing candidate screening view. Candidate profiles can be assigned to vacancies and moved through received, review, shortlisted, interview, selected, and rejected stages. Recruiter notes and stage changes are persisted with the candidate record locally and synchronized when the user explicitly syncs.

## Automated browser regression tests

The Playwright suite covers dashboard rendering, vacancy creation and localStorage persistence, English/Amharic navigation switching, and OCR/online settings visibility.

```bash
npx playwright install chromium
npm run test:e2e
```

Run `npm run test:api` for API authentication/sync smoke tests. Run `npm run test:all` for TypeScript/build checks, API smoke tests, and browser tests. The browser tests require installed project dependencies and a Playwright Chromium browser.
