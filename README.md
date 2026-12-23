# Akash P — React + Vite Portfolio

A responsive personal portfolio for Akash P, built with React, Vite and Lucide icons.

## Included

- Responsive single-page portfolio with About, Skills, Projects, Experience, Certifications and Contact sections.
- Professional portrait supplied with the request.
- Resume download using the actual uploaded resume document converted to `public/resume-akash-p.pdf`.
- LinkedIn and GitHub profile links, plus `tel:` and `mailto:` contact links.
- Contact form with browser validation and honest success/error feedback. It does **not** pretend to send messages unless a submission endpoint is configured.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build and preview

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## Configure your details

Edit `src/config.js` to update your phone number, email address, LinkedIn URL, GitHub URL or resume filename. The current values are based on the resume and profile links supplied with the request.

## Enable contact form submissions (optional)

The contact form validates fields in the browser. To deliver submissions, create a form with a provider such as Formspree, copy its endpoint, and set `VITE_FORMSPREE_ENDPOINT` in a local `.env` file (see `.env.example`). Restart Vite after changing environment variables. Without an endpoint, the form clearly explains that it is not connected and directs visitors to the email link; it will not show a false success message.

## Deployment

Run `npm run build` and deploy the contents of `dist/` to any static host that supports Vite-built sites, such as Netlify, Vercel or GitHub Pages. Configure the optional environment variable in the hosting provider if you enable the form.

## Notes

- Social profile URLs are kept in `src/config.js` so they can be changed easily.
- External social links open in a new tab with `rel="noreferrer"`.
- Resume downloads as `Akash-P-Resume.pdf`.
- The source resume supplied was a DOCX file; the included PDF is a conversion of that document, not a fabricated resume.
