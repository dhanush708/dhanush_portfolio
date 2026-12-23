# Dhanush A. — Engineering portfolio

A static React / TypeScript site. No backend, API keys, database or Figma runtime required. Use **Download code** in Make and unpack the ZIP. Keep `public/` alongside `src/`.

## Run outside Make

Use Node 22.12+ and pnpm 10. In the extracted folder:

```sh
pnpm install
pnpm exec vite --config vite.portable.ts
```

Build with `pnpm exec vite build --config vite.portable.ts`. Serve `dist/` at the domain root, rewriting unknown paths to `/index.html` for React Router (including `/projects/*`). Do not open the HTML via `file://`. The portable config works even if the export omits hidden Make metadata. In the original Make checkout, `pnpm build` uses the managed config. Type check: `pnpm exec tsc --noEmit`.

## Deploy to Vercel

`vercel.json` sets the install and build commands, the `dist` output and the rewrite that lets routes such as `/projects/aloy` load directly. Import the repository in Vercel, or run `npx vercel --prod` from this folder. No environment variables are needed.

## Resume

Put your PDF in `public/resume/` and name it exactly `Dhanush_A_Resume.pdf` (see `public/resume/PUT_YOUR_RESUME_HERE.txt`). The header, hero, about page, footer and Ctrl+K menu all open `/resume/Dhanush_A_Resume.pdf` in a new tab. If the file is missing, the site shows a "resume not uploaded yet" page instead of a broken link. To change the file name, edit `resume` in `src/app/projects.ts`.

## Source map

- `src/app/routes.ts`: home, work, about, experience, dynamic project route and fallback.
- `src/app/projects.ts`: ordered case data, repository paths and demo URLs. Keep the exhibit and related-work indices in sync when reordering.
- `Pages.tsx`: layout, work index, case studies and profile. `Exhibit.tsx`, `Stack.tsx`: interaction studies and the pointer-tilting CSS 3D runtime layers. `Releva3D.tsx`: the draggable Three.js RELEVA model, lazy-loaded only on that page; `Mechanism.tsx` is its SVG fallback when WebGL is unavailable. Changes are in-memory and reset on navigation.
- `Sections.tsx`: home evidence strip, capability explorer, working principles, resume notice and route error screen. `Palette.tsx`: Ctrl/Cmd+K command menu.
- `src/index.css`: responsive layouts, transitions and reduced motion. Anton, Inter and IBM Plex Mono are bundled via Fontsource.

## Assets and boundaries

`public/dhanush.webp` is a monochrome cutout of the supplied portrait. Project assets were optimized from the author's GitHub repositories: `pcparts/src/assets/hero-rig.jpg`, `energy-resilience-decision-engine/docs/screenshots/05_optimization_desktop.png` and `mini-checkout-browser-tests/docs/evidence/filled-cart-1280px.png`. Other exhibits are illustrations, not product screenshots or connections to production systems. No usable Hostel Hub workflow screenshots or ADMS hardware photos were available. See the linked public repositories for underlying implementation and licensing. No private code included.

The video lab uses a new 960×540, 24 fps, five-second zoom on the PCParts artwork. The H.264 CRF 12 source (2,325,932 bytes) was transcoded with FFmpeg libx265 CRF 28 and 43. The measurements describe those intermediate HEVC files, not the browser playback copies or a VisionVault benchmark. To repeat (encoder versions may change output):

```sh
for q in 28 43; do
  ffmpeg -i public/source.mp4 -c:v libx265 -x265-params pools=2 -crf $q /tmp/q$q.mp4
  for metric in ssim psnr; do
    ffmpeg -i public/source.mp4 -i /tmp/q$q.mp4 -lavfi $metric -f null -
  done
done
```

Outputs: 188,657 and 38,890 bytes. `view28.mp4` and `view43.mp4` are H.264 CRF 12 transcodes for compatibility. All other reported project results are documentation claims, not new evaluation runs. External demos depend on their respective hosts.
