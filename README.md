# Yasica Home Decor

Marketing website for Yasica Home Decor, a home furnishing business based in
Kolkata. The site presents products and services, accepts appointment requests
through WhatsApp, and sends contact-form submissions through FormSubmit.

## Technology

- React 19
- React Router
- Vite
- Tailwind CSS
- Swiper

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run build
```

## Routes

- `/` - Home page
- `/product/:slug` - Product details
- `/book` - Appointment request form

Unknown routes display the site's not-found page.

## Deployment

The project builds to `dist/`. The included `public/_redirects` file configures
static hosts such as Netlify to serve `index.html` for client-side routes.
