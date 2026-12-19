# My 2026 in Motion

A personal Strava year-to-date recap built with React 19, Vite 8, Tailwind CSS 4, TanStack Query and Lucide. It reads a public JSON snapshot. No Strava credentials, database or server functions are needed.

> **Create Yours at: <https://milescape.mskian.com/>**  

## Quick start

Use Node.js 24 and pnpm If you use Corepack, enable it and run pnpm from the project directory so it can read the packageManager field.

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. To test the production build, run these commands.

```sh
pnpm build
pnpm preview
```

The included dist folder is ready to upload to a static host. Serve it over HTTP or HTTPS. Opening index.html directly from disk can block the JSON request.

## Update the recap

Edit [public/stats.json](public/stats.json). Use numbers without thousands separators or units.

```json
{
  "date": "2026-12-18",
  "cycling": { "count": 105, "minutes": 8569, "km": 3284, "gain": 9901 },
  "running": { "count": 133, "minutes": 4264, "km": 683, "gain": 2904 }
}
```

| Field | Meaning |
| --- | --- |
| date | Snapshot date in YYYY-MM-DD format |
| count | Number of rides or runs |
| minutes | Total hours multiplied by 60 plus remaining minutes |
| km | Distance in kilometres, including fractions |
| gain | Total elevation gain in metres |

All numeric fields must be nonnegative. Only km accepts decimals. Totals are calculated automatically. Average speed and pace use the supplied totals and may differ slightly from Strava. Refresh after updating. For a manual deployment, rebuild and upload dist again.

## Publish with GitHub Pages

1. Extract the ZIP. Put the contents of the project folder in the repository root, including .github, .gitignore, package.json and pnpm-lock.yaml.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** under **Build and deployment → Source**.
3. Push to main. For another branch, change the branch filter in [.github/workflows/pages.yml](.github/workflows/pages.yml).
4. Open **Actions → Publish recap**. The build installs locked dependencies and uploads dist. The deploy job publishes that artifact to the github-pages environment.
5. Open the deployment URL shown in the completed job. To republish manually, choose **Run workflow** from the workflow page.

The Vite base is relative, so the site works at a domain root or under a repository path. Commit the source and lockfile. Generated dist and node_modules are ignored. Future pushes to main, including edits to public/stats.json, trigger a fresh deployment. Only include information you intend to publish.

## Controls and performance

- Choose All, Cycling or Running. Shared sport links use ?sport=cycling or ?sport=running.
- Share opens the native share sheet when supported. Clipboard success shows a 2.5-second toast. Manual copy is available when browser permissions block copying.
- Light, dark and AMOLED preferences are stored locally when available.
- Play and pause affect only the illustration. Reduced motion starts it paused. Hidden tabs and offscreen scenes suspend animation.
- CSS transforms and SVG animation drive the movement. Pedal positions are computed once. The site bundles two local Latin WOFF2 fonts.

## Customization

The cyclist wears a vented yellow helmet with a chin strap and sports glasses. The runner has contrasting racing shoes with white soles. Edit Helmet and RacingShoe in Scene.jsx to customize the gear.

| File | Purpose |
| --- | --- |
| main.jsx | Header, title, year, sport filters, cards and footer |
| Controls.jsx | Theme picker and sharing |
| Scene.jsx | Landscape, athlete geometry and visibility controls |
| style.css | Theme colors, typography, layout and keyframes |
| stats.js | JSON loading and validation |
| index.html | Page title, meta description and social sharing tags |

To reuse the site for a different year, update the year in main.jsx and index.html as well as the snapshot date. For non-Latin text, add the required font subset or a suitable fallback.

## Search and social previews

**Page title** — Santhosh’s 2026 Strava Stats | Cycling & Running

**Meta description** — Explore Santhosh’s 2026 cycling and running stats on Strava, including distance, time, elevation gain, average cycling speed and running pace.

The title and description are in the HTML head, so they are available before JavaScript loads. Open Graph and X summary tags use the same wording. All sport filters share this metadata. The text omits changing totals so you can update distances in public/stats.json without editing the page description.

When changing the athlete or year, update the title and description in [index.html](index.html), including the matching og and twitter tags. Run `pnpm build` and check dist/index.html before publishing. Social platforms may cache earlier previews.

## Troubleshooting

- If stats fail to load, check the served stats.json URL, date and numeric fields. Fix the JSON and press Retry.
- If Pages returns 404, check the deployment job, publishing source and repository path. Keep the trailing slash on the site URL.
- If a dependency update changes package.json, run pnpm install locally and commit the updated lockfile before deploying.

## License

Project code is available under the [MIT License](LICENSE). Inter and Anton retain their own licenses in public. Third-party packages and trademarks remain subject to their respective terms.
