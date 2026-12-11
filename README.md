# CyberGuard

CyberGuard is an Azerbaijani-first digital safety website with an English language option, educational guides and a client-side demonstration scanner.

## Local development

Use Node.js 20.9 or later. From the project root:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To verify a production build and run it locally:

```sh
npm run build
npm run typecheck
npm start
```

## Pages

- `/` presents the platform and links to its main features.
- `/threats` covers four online threat categories with examples and safe responses.
- `/scanner` demonstrates risk analysis and suggests practical next steps.
- `/academy` contains five expandable modules.

## Project layout

- `src/app/` contains the Next.js App Router pages, metadata, favicon and Tailwind styles.
- `src/components/homepage.tsx` contains the homepage content.
- `src/components/site-frame.tsx` contains shared navigation, footer and language state.
- `src/components/education-pages.tsx` contains the three internal page views.
- `src/components/scanner.tsx` contains the scanner form, validation feedback and risk result.
- `src/lib/content.ts` and `src/lib/education.ts` contain Azerbaijani and English copy.
- `src/lib/scanner.ts` contains URL and message validation and the warning-sign analysis rules.
- `public/security-shield.webp` contains the original hero illustration.

## Scanner and localization

The demonstration scanner evaluates common warning signs in the browser. It does not open links, make requests, store inputs, or run an AI or threat intelligence service. A low result only means the included rules found few or no warning signs. The language preference is stored locally. Azerbaijani is the initial server-rendered language and default SEO metadata.

## GitHub and Vercel

Commit the project source, public assets, configuration and `package-lock.json` to the GitHub repository. The project’s `.gitignore` excludes local dependencies, build output and environment files.

For a future Vercel deployment, import that repository, select the Next.js preset and use the directory containing `package.json` as the Root Directory. Use Node.js 24.x, the version tested in final QA. Vercel can use the preset defaults for install, build and output. The project requires no environment variables. Use `npm start` to run the built app locally.
