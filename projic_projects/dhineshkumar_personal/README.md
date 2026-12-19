# Dineshkumar — Political Portfolio Website (Vite + React + Firebase)

A fast, modern, light-themed personal portfolio built with **Vite**, **React 19**, **React Router**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Firebase** (Auth, Firestore, Storage), and **Google Analytics 4 (GA4)**.

## Pages Included
- **Home** (`/`) — Ambient BJP-inspired hero, animated impact stats, featured highlights bento grid, quote banner, gallery preview, and quick links.
- **About** (`/about`) — Biography, core service pillars, and leadership journey timeline.
- **Highlights** (`/highlights`) — Filterable milestones and senior leader meetings with detail modal.
- **Gallery** (`/gallery`) — Filterable photo grid with full-screen keyboard-accessible lightbox.
- **Press & Media** (`/media`) — News clippings, interviews, speeches, and press releases.
- **Initiatives** (`/initiatives`) — Welfare & community programs with measurable impact metrics.
- **Events** (`/events`) — Upcoming & completed events and *Jan Sunwai* schedule.
- **Contact** (`/contact`) — Masked office card, WhatsApp shortcut, optional Google Map embed, and inquiry form.
- **Admin Panel** (`/admin` & `/admin/login`) — Upload photos + descriptions, manage highlights, events, press items, initiatives, profile/stats, and contact inbox.

## Quick Setup

1. Install dependencies and copy `.env.example`:
   ```bash
   npm install
   cp .env.example .env.local
   ```

2. Fill in `.env.local`:
   - `VITE_GA_MEASUREMENT_ID`: Your GA4 Measurement ID (`G-XXXXXXXXXX`).
   - `VITE_FIREBASE_*`: Your Firebase Web App config keys.

3. Configure Firebase Console:
   - Enable **Authentication → Email/Password** and create an admin user. Copy the user's **UID**.
   - Create a **Cloud Firestore** database and deploy `firestore.rules`.
   - Create a collection named `admins` and add a document with Document ID = `<ADMIN_UID>` (e.g. `{ "role": "admin" }`).
   - Enable **Firebase Storage** and deploy `storage.rules`.

4. Run locally:
   ```bash
   npm run dev
   ```
   Build for production:
   ```bash
   npm run build
   ```
   Deploy to Firebase Hosting:
   ```bash
   npx firebase-tools deploy
   ```
   Without `.env.local` Firebase keys, the site automatically renders in **preview mode** with masked sample data so every page can be reviewed immediately.
