# DevDashboard

DevDashboard is a React + Vite web app for searching, analyzing, and comparing developer profiles using public developer APIs. It focuses on GitHub profile analytics, repository exploration, public activity, multi-platform comparison, and developer-related news.

The project is built as a frontend web service course project. Authentication is simulated on the client with `localStorage`, while all profile and repository data is fetched from public APIs.

## Main Features

- Search any GitHub username from the Home page.
- Keep the last searched GitHub user active across Dashboard, Repositories, and Activity pages.
- View a dashboard with profile details, repository stats, total stars, language usage, and repository activity charts.
- Browse repositories by GitHub username.
- Filter repositories by search text.
- Sort repositories by recent updates, stars, or forks.
- Open a repository details page with metadata, contributors, and GitHub links.
- Compare developers across supported platforms.
- Use GitHub, Stack Overflow, and Codeforces data in comparisons.
- View public GitHub activity events for the active user.
- Read developer and programming news.
- Manage local settings for StackOverflow user ID, Codeforces handle, and notification preference.
- Switch between dark and light themes.
- Switch between English and Arabic layout/text.
- Use protected app routes after simulated login/register.
- Responsive layout with dashboard sidebar navigation.

## APIs Used

### GitHub REST API

Used for:

- User profile data
- Repository lists
- Repository details
- Repository contributors
- Public activity events
- Stars, forks, issues, watchers, languages, followers, and following



### Stack Exchange API

Used for Stack Overflow comparison data:

- User reputation
- Question counts
- Answer counts
- Badge information

### Codeforces API

Used for competitive programming comparison data:

- Rating
- Max rating
- Rank
- Contest rating history

### NewsAPI

Used on the News page for developer/programming news.

## Tech Stack

- React 19
- Vite 8
- JavaScript
- CSS
- Recharts
- Framer Motion
- ESLint
- Browser `localStorage` and `sessionStorage`
- Public REST APIs

## Project Structure

```txt
src/
  api/             API clients for GitHub, StackExchange, and Codeforces
  assets/          Static images and default Vite assets
  auth/            Local fake-auth storage helpers
  components/      Reusable UI components
  context/         Auth, theme, and language providers/hooks
  layouts/         Main public layout and dashboard layout
  pages/           App pages and route screens
  router/          Hash-based app router
  theme/           Theme persistence and DOM theme application
  utils/           Helpers for scores, dates, formatting, and active user state
```

## Important Files

- `src/router/AppRouter.jsx`: Defines public and protected hash routes.
- `src/pages/Landing.jsx`: Home page and GitHub username search entry point.
- `src/pages/Dashboard.jsx`: Main GitHub analytics dashboard.
- `src/pages/Repositories.jsx`: Repository browser with filters and sorting.
- `src/pages/RepositoryDetails.jsx`: Detailed repository screen.
- `src/pages/Compare.jsx`: Multi-platform developer comparison.
- `src/pages/Activity.jsx`: GitHub public activity for the active user.
- `src/pages/Settings.jsx`: Local settings and account handles.
- `src/pages/AboutPage.jsx`: Project overview and team/API information.
- `src/pages/News.jsx`: Developer news feed.
- `src/utils/activeUser.js`: Shared active searched-user storage.
- `src/auth/authStorage.js`: Simulated auth helpers.
- `src/i18n/translations.js`: English and Arabic translations.


## Available Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Creates a production build in `dist/`. |
| `npm run preview` | Serves the production build locally. |
| `npm run lint` | Runs ESLint on the project. |

## Authentication Notes

Authentication is frontend-only and used for demonstration.

- Register stores a local user record in `localStorage`.
- Login checks the saved email and password.
- A fake token is generated with `btoa`.
- Protected routes redirect unauthenticated users to `#/login`.
- This is not production authentication.

## Local Storage Keys

| Key | Purpose |
| --- | --- |
| `dev-dashboard-auth` | Stores the current simulated auth session. |
| `dev-dashboard-users` | Stores registered demo users. |
| `dev-dashboard-last-user` | Stores the active searched GitHub username. |
| `dev-dashboard-language` | Stores selected language. |
| `dev-dashboard-theme` | Stores selected theme. |
| `so-user-id` | Stores StackOverflow user ID from Settings. |
| `cf-handle` | Stores Codeforces handle from Settings. |

## Notes And Limitations

- API data depends on public API availability and rate limits.
- GitHub token usage is optional but recommended for higher rate limits.
- NewsAPI may require a valid API key depending on environment and usage.
- Authentication is intentionally simulated for course/demo purposes.
- The production build may show a Vite chunk-size warning; this does not stop the app from building.

## Team

- Mira Alabed - Student ID: 1220467
- Aya Assi - Student ID: 1220794
- Maryam Abualia - Student ID: 1231486

## Course Project Summary

DevDashboard demonstrates how to consume public APIs, organize frontend state and routing, protect client-side routes, persist user preferences locally, and present developer data in a dashboard-style interface.
