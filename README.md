# Manaswitha's Portfolio

React + Vite + Tailwind CSS portfolio.

## Run locally

```bash
npm install
npm run dev
```

## Build for deployment

```bash
npm run build
```

## Contact form setup (Formspree)

1. Create a form at https://formspree.io/ and configure the destination email address.
2. Copy the form ID from the endpoint shown by Formspree (the part after `/f/`).
3. Open `src/components/Contact.jsx` and replace `YOUR_FORM_ID` in `FORMSPREE_ENDPOINT` with that ID.
4. Restart the dev server and submit a test message. The form will not send messages until this is configured.

## Project case studies

The project detail pages are available at:
- `/projects/placement-round-planner`
- `/projects/ai-research-assistant-for-pdfs`

`vercel.json` rewrites paths to the React app so direct visits and refreshes on case-study URLs work on Vercel.

## Certificates

Certificate PDFs are stored in `public/certificates/`. Cards link to both the PDF and the verification page when available.
