# KARW Studio homepage

Next.js (App Router), TypeScript, plain CSS. Motion: GSAP (ScrollTrigger, SplitText), Lenis smooth scrolling and one WebGL2 shader.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- Copy, projects, services and FAQs: `lib/content.ts`
- Homepage: `app/page.tsx`; project pages: `app/projects/[slug]/page.tsx` (same addresses as the current site); styles: `app/globals.css`
- Opening scene: `components/Hero.tsx`, wall shader `lib/wall-gl.ts`
- Scroll scenes: `components/Motion.tsx`, `components/ProjectMotion.tsx`; smooth scrolling and menu links: `lib/scroll.ts`
- Photos: `public/img`

Visitors who ask their device for reduced motion get a still version of the page. Browsers
without WebGL2 get the same wall drawn in CSS.

Before going live on karwstudio.com:

- Remove the `robots` line in `app/layout.tsx` and add `metadataBase` with the real domain.
- Replace the traced logo in `components/Logo.tsx` with the original artwork.
- Connect the enquiry form to an inbox or CRM (it currently opens the visitor's email app).
