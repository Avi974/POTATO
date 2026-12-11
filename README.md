# POTATO - forex dashboard

React front end for a small forex dashboard, bootstrapped with Create React App.
A home screen shows the account summary and headlines; a dashboard shows a
Plotly price chart and technicals. Data comes from a small HTTP API.

## Requirements

- Node.js and npm
- The API backend running and reachable

## Setup

```bash
npm install
```

The API client (`src/app/api.js`) takes its base URL from `REACT_APP_API_URL`,
which lives in `.env`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

Point it at your backend if it runs somewhere else. Create React App reads
`.env` at startup only, so restart the dev server after editing it.

## Run

```bash
npm start
```

The app runs on <http://localhost:3005>. The `start` script sets `PORT=3005`,
so the default Create React App port 3000 is not used.

| Route | Page |
| --- | --- |
| `/` | Account summary and headlines |
| `/dashboard` | Price chart and technicals |

When the backend is not reachable the dashboard falls back to the built-in
pair and granularity lists and logs a warning in the console.

## Scripts

- `npm start` - dev server on port 3005
- `npm test` - test runner in watch mode
- `npm run build` - production build into `build/`

## Layout

```
src/app/         API client and shared data (pairs, granularities, counts)
src/components/  Reusable UI pieces
src/pages/       Home and Dashboard
public/          Static assets
```
