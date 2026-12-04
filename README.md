# Verdant Lands — Next.js informational website

Requires Node.js 20.9+ (use a currently supported LTS). Run `npm install`, copy `.env.example` to `.env.local`, then `npm run dev`. Open http://localhost:3000. For deployment run `npm run build` and `npm start`.

## Customize before publishing
- Replace fictional brand, sample project names, illustrations and service copy with verified company details. Edit `src/config/site.js`, `app/layout.js`, and the page files. Artwork is original SVG placeholder illustration, not actual property photography. Replace it with licensed optimized photos; update the image paths, dimensions and alt text.
- Set `SITE_URL` to your real HTTPS domain, and configure the contact email/phone/WhatsApp (international digits only for WhatsApp). The form opens an email draft or WhatsApp, not a server-side delivery system. Without configuration it explicitly shows demo mode.
- The placeholder domain triggers noindex and an empty sitemap. Once the real domain is set, the site becomes indexable. Verify canonical URLs, robots.txt, sitemap.xml, structured data, and page content after deployment.
- Add a real social sharing image and verified business address/organization details. Add separate location/property pages only for genuine listings with unique content. Do not invent prices, testimonials or approvals.
- Verify the domain in Google Search Console, submit the sitemap, set up an accurate Google Business Profile if eligible, and run Lighthouse and PageSpeed Insights on mobile and desktop. Monitor LCP, INP and CLS with field data. Rankings are not guaranteed.
- GSAP ScrollTrigger is limited to the home page; reduced-motion preferences are respected. Content is rendered on the server and visible without JS.

## Cinematic v2
- `src/app`: server-rendered routes and metadata.
- `src/components/home`: Hero, Vision, ProjectShowcase and scoped HomeMotion.
- `src/components/layout`: responsive navigation.
- `src/components/shared`, `forms`: reusable content and inquiry form.
- `src/config/site.js`: company configuration and demo project content.
- `src/styles/globals.css`: visual system and responsive breakpoints.
- Desktop GSAP: scroll-linked parallax, pinned expanding image, pinned horizontal gallery. Mobile: regular vertical content with lighter reveals. Reduced motion: static content. Native scrolling is retained.
- Poppins is self-hosted by next/font at build time; internet access is required during the first build to obtain the font.
- Demo illustrations and project names are not real listings. Replace them with owned property photography and verified information. Contact form opens an email or WhatsApp draft, not a backend submission.
