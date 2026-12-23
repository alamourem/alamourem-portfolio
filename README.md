# alamourem.com — Portfolio of Mohammed Alamour

Personal portfolio and research showcase for **Mohammed Alamour** — M.A. Student in Clinical Psychology, trilingual behavioral researcher (Arabic, Hebrew, English), and exploring Human-AI evaluation.

**Live Site:** https://alamourem.com

## Tech Stack
- **Framework:** [Astro](https://astro.build) + [Tailwind CSS v4](https://tailwindcss.com)
- **Production Hosting:** Cloudflare Workers Static Assets (`wrangler.jsonc`, custom domains `alamourem.com` & `www.alamourem.com`)
- **DNS & Email Routing:** Cloudflare (`mohammed@alamourem.com`)
- **Cloud Run Ready:** Multi-stage `Dockerfile` + `nginx.conf` (port `8080`) included for future Google Cloud Run / Gemini API backends

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```
