# rivieramaya.tech

Website of Riviera Maya Tech Builders, built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages.

## Run it locally

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes the site to dist/
```

## Add an event

Add one entry to `src/data/events.json`. The site shows upcoming events on the home and events pages, and hides them once they end.

```json
{
  "id": "2027-01-20-pdc",
  "type": "built-in-paradise",
  "title": "Built in Paradise",
  "chapter": "Playa del Carmen",
  "headline": "Built in Paradise in Playa del Carmen",
  "note": "Playa del Carmen chapter",
  "start": "2027-01-20T18:30:00-05:00",
  "end": "2027-01-20T21:00:00-05:00",
  "time": "6:30 PM – 9:00 PM",
  "timeShort": "6:30 – 9 PM",
  "timeNote": "Two presentations, then networking",
  "venue": "Venue name",
  "address": "Street, 77710 Playa del Carmen, Q.R.",
  "price": "Free",
  "priceNote": "RSVP helps us pick the venue",
  "description": "What happens at the event.",
  "bring": [],
  "rsvp": "https://luma.com/...",
  "also": [{ "label": "Meetup", "url": "https://www.meetup.com/..." }]
}
```

- `id`: unique, by convention `YYYY-MM-DD-chapter` (`pdc`, `tulum`, `pm`, `cun`).
- `type`: `coworking`, `built-in-paradise`, `social`, `workshop`, `hackathon` or `other`.
- `chapter`: `Playa del Carmen`, `Tulum`, `Puerto Morelos` or `Cancún`.
- `start` / `end`: with the `-05:00` offset (Quintana Roo, no daylight saving).

The build checks every entry. A missing field, a misspelled chapter, a bad date or an end before the start stops the build with a message naming the entry, so a mistake never reaches the live site.

Events with no date yet (a chapter in the works, a hackathon) go in `src/data/coming-soon.json`.

Preview the site as of another day with `?date=2027-01-15` in the URL.

Search-engine data (the JSON-LD block in `src/pages/events.astro` and `index.astro`) is still written by hand.

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/` | The pages: `index`, `events`, `privacy` |
| `src/data/` | `events.json` and `coming-soon.json` |
| `src/content.config.ts` | The rules each event must follow |
| `src/components/EventsData.astro` | Puts the event data on the page |
| `public/` | Files served as they are: `assets/`, `emails/`, `CNAME`, `robots.txt`, `sitemap.xml` |
| `public/assets/meetups.js` | Renders the event cards in the browser |
| `.github/workflows/deploy.yml` | Builds on every push and pull request; deploys from `main` |

## Deploying

Pushes to `main` build the site and deploy it with GitHub Actions. In the repository settings, Pages → Build and deployment → Source must be set to **GitHub Actions**.
