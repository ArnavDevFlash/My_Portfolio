# Arnab Guha  Portfolio

Personal portfolio for Arnab Guha, Senior Software Engineer, Applied AI Builder, and Product Manager.

## Edit content

All copy, metrics, case studies, resume project links, experience, skills, and links live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

Replace [`public/resume.pdf`](public/resume.pdf) to update the Download Resume button.

GitHub currently points to a placeholder URL in the data file.

The contact form sends client details to `arit765@gmail.com`. The first live submission can trigger a FormSubmit confirmation email; open that message and confirm the address so later inquiries arrive in the inbox.

SEO and AEO metadata, sitemap, robots, JSON-LD, FAQ copy, and `public/llms.txt` live alongside the portfolio content. Update [`src/lib/seo.ts`](src/lib/seo.ts) when the public positioning changes.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Lucide React
