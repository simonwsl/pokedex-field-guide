# Pokédex Field Guide

A responsive Pokédex web application developed as an individual final project for CodingBN Cohort 4.

## Project Overview

Pokédex Field Guide allows users to explore Pokémon from the National Pokédex, view detailed information, build a team, compare Pokémon and test their knowledge through an interactive quiz.

The visual design is inspired by Kairosoft's retro-style interfaces, using a green and amber colour palette, monospace typography and rectangular interface elements.

## Project Links

- Live Website: https://pokedex-field-guide-woad.vercel.app
- GitHub Repository: https://github.com/simonwsl/pokedex-field-guide

## Features

### Field Guide

- Browse 1,025 Pokémon using live API data.
- Search by Pokémon name or National Pokédex number.
- Filter by 18 Pokémon types.
- Sort by name or number.
- Switch between grid and list views.
- Display 12 Pokémon per page.
- Preserve search and filter settings through URL parameters.
- Switch between live data and a bundled offline sample of 25 Pokémon.

### Pokémon Details

- Pokémon artwork and identification number.
- Types, height, weight and abilities.
- Individual base stats and base stat total.
- Type weaknesses, resistances and immunities.
- Evolution chains and evolution requirements.
- Additional species information.

### Team Builder

- Build a team of up to six Pokémon.
- Add and remove team members.
- Prevent duplicate team members.
- Save team selections using localStorage.
- Analyse average base stats, type coverage and shared weaknesses.

### Compare Pokémon

- Compare two Pokémon side by side.
- Display individual stats using mirrored stat bars.
- Compare base stat totals and defensive type matchups.
- Swap selected Pokémon.
- Preserve comparison selections through URL parameters.

### Pokémon Quiz

- Eight randomly selected questions.
- Pokémon silhouette identification.
- Four multiple-choice answers per question.
- Immediate answer feedback.
- Score, accuracy and streak tracking.
- Persistent personal best score.
- Keyboard controls and replay functionality.

### User Interface and Accessibility

- Responsive layouts for desktop and mobile devices.
- Light and dark themes.
- Persistent theme preferences.
- System colour preference detection.
- Keyboard navigation and visible focus indicators.
- Skip-to-content navigation.
- Reduced motion support.
- Loading, error and empty states.
- Consistent dropdown styling across browsers.
- Custom page-not-found route.

## Technologies Used

- React
- JavaScript
- JSX
- Vite
- React Router
- Tailwind CSS
- CSS
- PokéAPI
- Browser localStorage
- Git and GitHub
- Vercel

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/simonwsl/pokedex-field-guide.git
```

Navigate to the project directory:

```bash
cd pokedex-field-guide
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run code linting:

```bash
npm run lint
```

## Application Routes

| Route | Description |
| --- | --- |
| `/#/` | National Pokédex Field Guide |
| `/#/pokemon/:id` | Individual Pokémon details |
| `/#/team` | Team Builder and analysis |
| `/#/compare` | Pokémon comparison |
| `/#/quiz` | Pokémon identification quiz |
| Other routes | Page Not Found |

The application uses hash-based routing to support direct navigation and page refreshes on static hosting.

## Project Structure

```text
pokedex-field-guide/
├── public/
│   └── pokemon/
├── scripts/
│   └── generateDataset.mjs
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── classroom-pokemon.json
│   ├── App.jsx
│   ├── Router.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data Sources

Live Pokémon information is retrieved from PokéAPI.

A bundled sample dataset containing the first 25 Pokémon was generated from PokéAPI as an alternative to the classroom reference dataset.

Artwork for these 25 Pokémon is stored locally to improve reliability and support the offline sample. Artwork for other Pokémon is retrieved from external PokéAPI artwork sources.

Live data and external artwork require an internet connection.

## Local Storage

The application uses versioned localStorage keys to preserve user preferences and progress.

| Storage Key | Purpose |
| --- | --- |
| `pokedex.team.v1` | Saved team members |
| `pokedex.quiz.best.v1` | Personal best quiz score |
| `pokedex.theme.v1` | Light or dark theme preference |

## Learning Outcomes

This project applies concepts covered throughout CodingBN Sessions 43–52, including:

- React components and JSX.
- Props, state and event handling.
- Tailwind CSS and responsive design.
- Array filtering, mapping and sorting.
- API fetching and asynchronous JavaScript.
- React hooks and custom hooks.
- Shared application state using Context.
- Browser localStorage.
- React Router and URL parameters.
- Error handling and fallback data.
- Accessibility and usability.
- Application testing and production deployment.

## Testing and Deployment

The application was tested during local development and after production deployment.

Testing covered navigation, search, filtering, sorting, pagination, Pokémon details, team management, comparison, quiz functionality, theme persistence, responsive layouts and offline sample behaviour.

The production application is hosted on Vercel, with source code maintained on GitHub.

## References

- CodingBN Cohort 4 — Sessions 43–52 classroom learning materials.
- React Documentation: https://react.dev/
- Vite Documentation: https://vite.dev/
- React Router Documentation: https://reactrouter.com/
- Tailwind CSS Documentation: https://tailwindcss.com/
- PokéAPI Documentation: https://pokeapi.co/docs/v2
- PokéAPI Artwork: https://github.com/PokeAPI/sprites
- Vercel Documentation: https://vercel.com/docs
- Kairosoft — Retro interface design inspiration.

## Acknowledgements

Thank you to the CodingBN trainers for their guidance,
classroom demonstrations and learning materials throughout
the programme.

Pokémon names, characters and artwork belong to their
respective copyright owners. This application is developed
for educational purposes and is not affiliated with the
official Pokémon franchise.

## Author

**Mohd Wusalim**

CodingBN Cohort 4

Final Project — December 2026