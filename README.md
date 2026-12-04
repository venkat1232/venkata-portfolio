# Venkata Jarugula — Portfolio

Personal portfolio site built with React 19, Vite, Tailwind CSS, and Framer Motion.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build in dist/
npm run preview  # serve the production build locally
npm run lint
```

## Editing content

All site content lives in `src/data.js`: bio, stats, services, projects and case studies,
skills, experience, education, certifications, testimonials, Insights notes, and social links.
The content follows the resume; keep the two in sync.

### Placeholders

Entries marked `placeholder: true` show on the dev server with a dashed **Placeholder** badge and are
**left out of the production build**. A section with nothing but placeholders is hidden on the live site.
To publish an entry, replace its content and delete `placeholder: true`.

| What | Where in `src/data.js` | Also needed |
| --- | --- | --- |
| Certifications | `CERTIFICATIONS` | Optional verification links |
| GenAI / agentic project | `PROJECTS` (id 4) | Case study details |
| Recommendations | `TESTIMONIALS` | Each person's permission |

## Meeting scheduling

"Book a call" buttons open the Cal.com scheduler (`BOOKING.url` in `src/data.js`) in a popup, and the contact
panel has a "Book a call" tab with the calendar inline. Cal.com's script (`src/cal.js`) loads only when a visitor
opens the scheduler. To change the meeting type, paste a different Cal.com event link into `BOOKING.url`.

## Configuration

Create a `.env` file to override these optional settings:

```
VITE_FORMSPREE_ID=your_form_id          # contact form (defaults to the current form)
VITE_PLAUSIBLE_DOMAIN=vkjarugula.com    # enables Plausible analytics in production builds
```

The contact form includes a Formspree honeypot field (`_gotcha`) to filter spam.

## Social share image

`public/og-image.png` (1200×630) is the preview image shown when the site is shared on LinkedIn, Slack, etc.
