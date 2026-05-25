# DevDashboard

DevDashboard is a modern developer analytics platform built with React and Vite. The application allows users to search for developers, explore GitHub repositories, compare developer profiles across platforms, visualize repository statistics, and follow developer-related news through an interactive dashboard experience.

The project focuses on clean UI/UX, responsive design, data visualization, and integration with multiple public APIs.

---

## Features

### Developer Analytics

* Search for any GitHub developer profile
* View profile statistics and repository insights
* Track stars, forks, followers, and activity
* Visualize repository and language statistics with charts

### Repository Exploration

* Browse repositories for any GitHub user
* Search and filter repositories
* Sort repositories by stars, forks, or update date
* Open detailed repository pages with contributors and metadata

### Developer Comparison

Compare developers using multiple platforms:

* GitHub
* Stack Overflow
* Codeforces

### Activity & News

* Display public GitHub activity events
* Read developer and programming news
* Track recent repository actions and updates

### User Experience

* Dark / Light mode support
* Arabic and English language support
* Responsive dashboard layout
* Protected routes with simulated authentication
* Persistent local settings using localStorage

---

## Tech Stack

* React
* Vite
* JavaScript
* Recharts
* Framer Motion
* CSS
* ESLint
* REST APIs

---

## APIs Used

### GitHub REST API

Used for:

* User profiles
* Repository data
* Contributors
* Activity events
* Repository statistics

### Stack Exchange API

Used for:

* Reputation
* Questions & answers
* Badge information

### Codeforces API

Used for:

* Competitive programming ratings
* Rank history
* Contest statistics

### NewsAPI

Used for displaying developer and programming news.

---

## Project Structure

```txt
src/
 ├── api/           API integrations
 ├── assets/        Static assets
 ├── auth/          Authentication helpers
 ├── components/    Reusable UI components
 ├── context/       Theme, language, and auth context
 ├── layouts/       Application layouts
 ├── pages/         Application pages
 ├── router/        Routing configuration
 ├── theme/         Theme management
 └── utils/         Helper functions
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project folder:

```bash
cd assignment1
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Create production build  |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

---

## Screens & Pages

* Landing Page
* Dashboard
* Repositories
* Repository Details
* Compare Developers
* Activity Feed
* Settings
* News
* Authentication Pages

---

## Authentication

Authentication in this project is frontend-only and implemented for demonstration purposes.

Features include:

* Register & Login
* Protected routes
* Local session persistence
* Simulated token handling using localStorage

---

## Notes

* Some APIs may have rate limits.
* GitHub tokens can be added for better request limits.
* NewsAPI may require an API key.
* This project is intended for educational and portfolio purposes.

---

---

## License

This project is available for educational and personal use.
