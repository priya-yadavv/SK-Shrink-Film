# SK Shrink Film website

A responsive company profile and enquiry website built with Next.js, TypeScript and Tailwind-ready CSS styling. It does not use a database or shopping features.

## Preview on your computer

1. Install the current Node.js LTS version from [nodejs.org](https://nodejs.org/).
2. Open this project folder in a terminal.
3. Run `npm install` once, then `npm run dev`.
4. Open the local address shown in the terminal (normally `http://localhost:3000`).

The production build command is `npm run build`.

## Before launch

- The supplied company and product photographs are in `public/images/`. The three product-catalogue photographs were cropped and optimized from the supplied product-photo PDF; no unrelated or generated images are used.
- A dedicated factory photograph was not present in the project media. The About and Manufacturing pages show clearly labeled replaceable placeholders for that image.
- Content photographs open in an accessible lightbox for a larger view.
- Confirm product sizes, thickness, dimensions, packaging quantity and minimum order quantity before publishing any specifications.
- Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS domain after it has been purchased and connected. This enables the canonical site base, sitemap URLs, and domain URL in structured data. The sitemap intentionally stays empty until a real domain is configured.
- The enquiry form validates the fields and prepares a WhatsApp message for the visitor to review and send. To receive submissions directly from a website form, connect a form service or serverless endpoint and configure its credentials on the server (never in browser code).

## Deploy to Vercel

1. Create a Vercel account and import this project from a Git repository, or upload it using Vercel's current project flow.
2. Keep the detected Next.js build settings and deploy a preview.
3. Add `NEXT_PUBLIC_SITE_URL` in the Vercel project's Environment Variables using the final domain with `https://`, then redeploy.
4. After purchasing a domain through GoDaddy, add that domain in Vercel's project Domains settings. Vercel will show the exact DNS records it expects for the current project.
5. Enter those exact records in GoDaddy DNS. Do not copy generic DNS values from an old guide; use the values shown by Vercel for this project.
6. Wait for Vercel to verify the domain and issue HTTPS. Confirm both the root domain and `www` domain in the Vercel Domains screen and set the preferred one to redirect to the other.
7. In Google Search Console, verify ownership of the final domain, then submit `https://YOUR-DOMAIN/sitemap.xml` after deployment.

The site is not published and no domain has been purchased or connected.
