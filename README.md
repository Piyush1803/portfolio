# Charge Cycle

The portfolio of Piyush Dhanwal, built as one EV charging session. Scrolling the
page charges it from 0% to 100%, and each section is one message in an OCPP 1.6
session.

| Section | OCPP message | What happens |
| --- | --- | --- |
| Hero | `BootNotification` | The screen powers on, the name types in, the status turns to Accepted |
| About | `Authorize` | An RFID card is tapped and accepted |
| Experience | `StartTransaction` | Current runs down a cable and lights each job |
| Skills | `MeterValues` | Skill groups on a meter panel with a running kWh count |
| Projects | `StatusNotification` | Cards with a charging border and a detail drawer |
| Open source | `DataTransfer` | Pull requests arrive like packets along a line |
| Also building, Beyond code | `Heartbeat` | A pulse line |
| Contact | `StopTransaction` | A full battery and a session receipt |

The OCPP log in the corner shows the messages as you reach each section. The
session, its energy count and its 7.4 kW rate are simulated in the browser.

## Run it

Needs Node.js 24.

```bash
npm install
npm run dev
```

Before pushing, run what CI runs:

```bash
npm run lint
npm run build
```

## Edit the content

All text, links and flags are in [`src/content/profile.ts`](src/content/profile.ts).

- **Add a missing link:** replace `TODO` with the full `https://` address. The
  site hides a link while it is still `TODO`.
- **Hide or show a project:** set its `visible` field.
- **Hide the studio block:** set `flags.showStudio` to `false`.
- **Update a pull request:** change its `status` to `"Merged"`, `"Approved"` or
  `"In review"`.

## Update the resumes

1. Put the PDFs in `resumes/`, using the file names listed at the end of
   `profile.ts`.
2. Run `npm run resumes`. It copies them to `public/resume/`.
3. Commit `public/resume/`. The `resumes/` folder itself is not committed.

A resume whose PDF is missing stays out of the download menu.

## Deploy

The site is static and runs on Vercel. Every push to `main` deploys it once the
GitHub repo is connected to the Vercel project.

To deploy by hand:

```bash
npx vercel login
npx vercel --prod
```

To add a custom domain, open the project in Vercel, go to **Settings → Domains**,
add the domain, and create the DNS records Vercel shows. Then redeploy, so the
sitemap, canonical link and social image use the new address.

## How it is built

Next.js (App Router, static), TypeScript, Tailwind CSS, Motion, GSAP with
ScrollTrigger, and Lenis.

- `src/components/sections`: one file per section
- `src/components/session`: the navbar battery, log console, smooth scrolling
- `src/lib/session-messages.ts`: the OCPP message each section sends

With `prefers-reduced-motion`, scroll-linked animation, particles and smooth
scrolling are off, and all content is visible from the start.
