# Set Piece Solutions Website

Production-ready Next.js starter for **https://setpiecesolution.com**.

## Positioning
Set Piece Solutions is positioned as Chicago's easiest way to turn an empty apartment into a fully furnished, move-in-ready rental.

Primary focus: apartment furnishing, rental property furnishing, Airbnb furnishing, Furnished Finder setup, corporate housing, and travel nurse housing.

Secondary support services: furniture delivery, moving, junk removal, and apartment staging.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Build
```bash
npm run build
npm run start
```

## Important edits before launch
1. Replace phone number in `lib/site.ts`.
2. Replace email in `lib/site.ts`.
3. Quote forms are currently wired to FormSubmit and send to `setpieceproperties@gmail.com`. The first test submission will send an activation email; click that activation link once to start receiving submissions.
4. Replace placeholder portfolio visuals with real project photos.
5. Replace placeholder imagery with your real staged apartment photos before publishing.
6. Update package prices if your pricing changes.

## Vercel deployment for setpiecesolution.com
1. Create a GitHub repository and push this folder.
2. Go to Vercel and import the GitHub repo.
3. Framework preset: Next.js.
4. Build command: `npm run build`.
5. Output directory: leave blank.
6. Add domain: `setpiecesolution.com`.
7. In your domain registrar DNS, set:
   - A record: `@` → `76.76.21.21`
   - CNAME record: `www` → `cname.vercel-dns.com`
8. In Vercel, redirect `www.setpiecesolution.com` to `setpiecesolution.com` or vice versa.
9. Vercel will provision SSL automatically once DNS resolves.

## Email forwarding
Use your registrar, Google Workspace, Zoho Mail, or ImprovMX to create:
- setpieceproperties@gmail.com
- quotes@setpiecesolution.com
- noah@setpiecesolution.com

## Lead funnel included
- Sticky mobile CTA
- Contact page quote form
- Quote form embedded on key landing pages
- SEO pages for Chicago furnishing searches

## Quote form email setup
The quote form posts to `https://formsubmit.co/setpieceproperties@gmail.com`.

Important: FormSubmit normally requires one-time email activation. After deployment, submit one test lead from the live site, then check `setpieceproperties@gmail.com` for the activation email and confirm it. After that, quote requests should go straight to that inbox.

## Suggested next integrations
- Calendly or Cal.com booking embed
- SMS capture via GoHighLevel, Twilio, or Zapier
- HubSpot CRM form endpoint
- Google Analytics 4
- Google Search Console
- Meta Pixel
