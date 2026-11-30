# Personal portfolio

A static Astro portfolio for GitHub Pages. Content is intentionally generic until you replace the placeholders; no backend is required.

## Local development

Install Node.js 22.23.4 or newer, then run:

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The build is written to `dist/`. `npm run lint` runs Astro's type and template checks. Browser tests use `npx playwright install chromium` once, then `npm test`.

## Personalize

Edit `src/data/site.ts`: replace `Your Name`, update the description and professional information, and set email, LinkedIn, GitHub, and résumé links. Empty links are hidden. Place the résumé in `public/documents/` and use a path such as `/documents/resume.pdf`. Update the experience and expertise arrays there as your history grows. Add verified employment history or accomplishments without including confidential information.

## Applications and media

Copy `src/content/projects/example.md` to a new Markdown file. The filename becomes its URL. Fill in the title, description, status, problem, solution, features, technologies, implementation and lessons. Set `placeholder: false`; optionally set `featured: true` and add `repository`, `live`, or `writeup` URLs. Markdown below the frontmatter appears in the case study. Leave URLs out for private or unreleased work.

Add media under `public/demos/`, then add `media` entries as shown in the example. Use `type: image` for screenshots or GIFs and `type: video` for MP4 or WebM. Give each meaningful alt text; video entries can have a poster and all entries can have captions. Multiple entries appear in order on the detail page. Images open at full size; videos have controls, are muted and loop, and are not preloaded. A video's poster is used on its project card. Use a poster for every video. The example SVG is a clearly labeled placeholder and should be replaced with real application captures.

For short demos, use MP4 (H.264) or WebM, roughly 1280×720, and aim for under 5–10 MB per clip. Compress larger recordings and use a JPEG/WebP poster. Longer demos can be linked in a write-up or included as video with `preload="none"`; keep files small enough for GitHub and visitors' connections. Avoid sensitive data in screenshots.

## Deploy to GitHub Pages

Push to a GitHub repository, set its default branch to `main`, and under Settings → Pages choose **GitHub Actions** as the source. The included workflow checks and builds pull requests and deploys pushes to `main`. It derives the base path from the repository name, including user sites named `OWNER.github.io`. To test a project path locally, run `BASE_PATH=/repository/ SITE_URL=https://OWNER.github.io npm run build` (PowerShell: `$env:BASE_PATH='/repository/'; $env:SITE_URL='https://OWNER.github.io'; npm run build`).

For a custom domain, configure it in GitHub Pages and point DNS to GitHub Pages according to GitHub's instructions. Update `SITE_URL` in the workflow to your `https://` domain and set `BASE_PATH` to `/` for a root domain. Configure both to match the actual public URL so canonical and Open Graph URLs are correct. GitHub Pages manages the custom domain when configured in repository settings.

The default `https://example.com` is a local-build placeholder; configure the real origin before sharing. Add a suitable Open Graph image if desired. External Google Fonts have local system-font fallbacks.

