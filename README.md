# DP Advertising

Professional quote request website for DP Advertising, built with Next.js App Router, TypeScript, Tailwind CSS, and Firebase.

## Features

- Home page with service cards for construction, printables, and clothing
- Dedicated quote flows at `/quote/construction`, `/quote/printables`, and `/quote/clothing`
- Client-side validation, loading state, error handling, and thank-you redirect
- Firestore writes to `constructionQuotes`, `printableQuotes`, and `clothingQuotes`
- Firebase Storage and Authentication prepared for future uploads and admin access
- Example Firestore and Storage security rules
- SEO metadata and Open Graph defaults

## Setup

If Node is installed system-wide, use the normal commands below.

If you are using the portable Node and Git copies in `.tools`, first run this in PowerShell:

```powershell
.\scripts\use-local-node.ps1
```

1. Install dependencies:

```bash
npm install
```

2. Copy `.env.example` to `.env.local` and fill in the public Firebase web app values:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

3. Run the site:

```bash
npm run dev
```

4. Before deploying, publish Firebase rules:

```bash
firebase deploy --only firestore:rules,storage
```

## Notes

Quote submissions require Firebase environment variables. Without them, the forms show a configuration error instead of silently failing.
