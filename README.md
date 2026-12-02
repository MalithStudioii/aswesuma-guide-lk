# Aswesuma Guide LK — A NexiaProLanka Initiative

A 100% free, mobile-first, bilingual (Sinhala-default & English) public information portal helping Sri Lankan citizens understand the **Aswesuma** welfare benefit program, estimate eligibility, generate formal A4 Sinhala PDF appeal letters, verify required documents, and share district-level updates.

> **Disclaimer:** This is NOT an official government website. Official source: Welfare Benefits Board ([wbb.gov.lk](https://wbb.gov.lk)).

---

## Tech Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **PDF Generation:** `jspdf` + `html2canvas` (100% client-side, zero server storage)
- **Community Q&A:** Firebase Firestore
- **Fonts:** `Noto Sans Sinhala` & `Inter` via `next/font/google`

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Firebase Environment Variables:**
   Copy `.env.local.example` to `.env.local` and fill in your Firebase project credentials:
   ```bash
   cp .env.local.example .env.local
   ```
   Required variables in `.env.local`:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

3. **Firestore Security Rules (Recommended):**
   Create a `comments` collection in Firestore. Example basic rules:
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /comments/{commentId} {
         allow read: if true;
         allow create: if request.resource.data.message is string
                       && request.resource.data.message.size() <= 400
                       && request.resource.data.district is string;
         allow update: if request.resource.data.diff(resource.data).affectedKeys().hasOnly(['helpfulCount']);
       }
     }
   }
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Under **Project Settings → Environment Variables**, add all `NEXT_PUBLIC_FIREBASE_*` variables and `NEXT_PUBLIC_SITE_URL`.
4. Click **Deploy**.
