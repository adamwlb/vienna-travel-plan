# Travel Guide

A lightweight, responsive travel guide with:

- Home page
- Day-by-day itinerary
- Travel details
- Google Maps location links
- Destination reveal on the home page
- Light and dark theme support

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Code linting

```bash
npm run lint
```

ESLint checks the code for common problems and style issues.

## Production export

```bash
npm run build
```

The project is configured for static export. This command generates the
deployable site in the `out/` directory.

## Deployment

Firebase Hosting serves the exported `out/` directory through the
`travel-guide` target.

GitHub Actions handles deployment:

- Pull requests from branches in this repository receive a Firebase Hosting
  preview deployment.
- Pushes to `main` deploy to the live channel.

## Project structure

```text
.github/
  workflows/    GitHub Actions workflows
app/
  components/
    common/       Shared layout, navigation, cards, and map link
    home/         Home page components
    itinerary/    Itinerary day and activity components
    trip-info/    Flight, hotel, and local transport sections
  helpers/        Location types and Google Maps URL helpers
  itinerary/      Itinerary route
  trip-info/      Trip information route
  page.tsx        Home route
  layout.tsx      Root layout and metadata
.firebaserc       Firebase Hosting target mapping
firebase.json     Firebase Hosting configuration
```

## Built with

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) icons

There is no backend required to run the guide.
