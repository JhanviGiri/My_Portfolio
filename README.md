# Jahanvi Giri Portfolio

## Run locally
1. Install Node.js (v18+) from https://nodejs.org
2. In this folder run:
   npm install
   npm run dev
3. Open the address shown (usually http://localhost:5173)

## Edit your details
Open `src/App.jsx`. At the top:
- LINKS: LinkedIn, GitHub, email and Google Drive resume URLs
- FORM_ENDPOINT: paste a Formspree URL (https://formspree.io/f/xxxx) so the contact form sends email. Left empty, it opens your mail app.
- PROJECTS: replace each YOUR-HANDLE GitHub URL and the Mallcom technologies
- EXP: add the Augment Infotec dates

## Deploy
npm run build, then upload the `dist` folder to Vercel or Netlify (or run `vercel` in this folder).
