# Playwright E2E Test Suite — Swag Labs (`saucedemo.com`)

[![Playwright Tests](https://github.com/bungalestari29-coder/pw-saucedemo--6304240052-/actions/workflows/playwright.yml/badge.svg)](https://github.com/bungalestari29-coder/pw-saucedemo--6304240052-/actions/workflows/playwright.yml)

Repositori ini berisi *automated end-to-end (E2E) testing* untuk aplikasi **Swag Labs** (`https://www.saucedemo.com`) menggunakan **Playwright** dengan pola **Page Object Model (POM)**, *custom fixtures*, skenario data-driven (`standard_user` dan `problem_user`), serta eksekusi *cross-browser matrix* (`chromium`, `firefox`, `webkit`) di GitHub Actions.

---

## Cara Menjalankan Test di Lokal

### 1. Instalasi *Dependencies* dan *Browser*
Pastikan Node.js sudah terpasang, lalu jalankan di direktori proyek:

```powershell
npm ci
npx playwright install
