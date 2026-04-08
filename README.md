# 101523555-lab-test2-comp3133 

Angular app that consumes the public Harry Potter API and displays character data with filtering and view switching.

**Angular project name:** `101523555-lab-test2-comp3133` 


## Student Information

- Name: Kenneth Shifa
- Student ID: 101523555

## App Description

This project implements the **Harry Potter theme** COMP3133 HTTP client lab using Angular and `HttpClient`.
It fetches Harry Potter character data from:

- `https://hp-api.onrender.com/api/characters`
- `https://hp-api.onrender.com/api/character/:id` (character details page)

## Lab requirements checklist

| Requirement | Where it is met |
|-------------|-----------------|
| Angular (current CLI stack) | `package.json`, Angular 21 |
| `HttpClientModule` + `HttpClient` | `app.config.ts` — `importProvidersFrom(HttpClientModule)` and `provideHttpClient()` |
| `FormsModule` + `ReactiveFormsModule` | `hp-dashboard.component.ts` imports |
| Service fetching API data | `services/hp-api.service.ts` |
| Interfaces / class for API data | `models/hp-character.model.ts`, `models/character-details.model.ts` |
| Custom pipe | `pipes/character-filter.pipe.ts` |
| ≥2 components (+ details) | `HpDashboardComponent`, `HpCharacterCardComponent`, `CharacterdetailsComponent` |
| Search / filter | Reactive form + `CharacterFilterPipe` on dashboard |
| `@for`, `@if`, `@switch` | Dashboard: `@for`, `@if`; cards: `@if`, `@switch`; details: `@if`, `@switch` (house) |
| `signal` state | `app.ts`, `hp-dashboard.component.ts`, `characterdetails.component.ts` |
| Angular Material UI | Toolbar, cards, fields, lists, chips, etc. |
| Character details route + API | `character/:id` → `GET .../character/:id` |


## Features Implemented

- Angular latest (generated with Angular CLI 21)
- `HttpClient` service layer (`HpApiService`) for API integration (list + character-by-id endpoints)
- Uses both `FormsModule` and `ReactiveFormsModule`
- TypeScript data structures:
  - Interfaces: `HpCharacter`, `Wand`, `CharacterDetailsData`
  - Class: `CharacterDetails` (maps API JSON to typed detail model via `fromApi()`)
- **Angular Material** for UI: toolbar, cards, form fields, select, checkbox, button toggles, progress spinners, chips, lists, buttons, icons
- Components:
  - `HpDashboardComponent` (character list)
  - `HpCharacterCardComponent` (summary cards with link to details)
  - `CharacterdetailsComponent` (`app-characterdetails`) — full details via route `character/:id`
- Search and filter:
  - Search by character name or actor
  - Filter by house
  - Filter alive-only characters
- Custom pipe:
  - `CharacterFilterPipe`
- Angular modern template features:
  - `@for` for list rendering
  - `@if` for loading/error/empty states
  - `@switch` for house (character cards + details page)
  - `signal` for state management (`characters`, `loading`, `error`, `cardView`)
- Material theme (`material-theme.scss`) plus component-level layout

## Screenshots of the application

### 1) Dashboard — grid view, all houses
Full character roster with search/filter panel, **Grid** layout, and house set to **All Houses** (437 characters). Shows toolbar, student ID banner, and Material cards.

![Dashboard grid all houses](screenshots/01-screenshot.png)

### 2) Dashboard — house filter (Gryffindor)
**Gryffindor** selected in the house dropdown; results narrowed to Gryffindor characters in grid view (47 characters).

![Dashboard Gryffindor filter](screenshots/02-screenshot.png)

### 3) Dashboard — house filter (Hufflepuff)
**Hufflepuff** filter applied; grid shows Hufflepuff characters including alive/deceased status and **Details** actions.

![Dashboard Hufflepuff filter](screenshots/03-screenshot.png)

### 4) Dashboard — house filter (Ravenclaw)
**Ravenclaw** filter with grid layout (23 characters).

![Dashboard Ravenclaw filter](screenshots/04-screenshot.png)

### 5) Dashboard — alive-only filter
**Alive characters only** checked; grid shows living characters only (307 characters).

![Dashboard alive characters only](screenshots/05-screenshot.png)

### 6) Dashboard — house filter (Slytherin)
**Slytherin** filter in grid layout (46 characters).

![Dashboard Slytherin filter](screenshots/06-screenshot.png)

### 7) Dashboard — list layout
**List** layout selected; horizontal cards for the full roster (437 characters).

![Dashboard list layout](screenshots/07-screenshot.png)

### 8) Dashboard — search + list layout
Search text **Weasley** with **List** layout; filtered results (12 characters).

![Dashboard search Weasley list](screenshots/08-screenshot.png)

### 9) Character details page
Detail view for **Harry Potter** via `character/:id`: profile, wand, casting, and **Back to list** navigation.

![Character details Harry Potter](screenshots/09-screenshot.png)



## How to Run Locally

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

## Build

```bash
npm run build
```

**Vercel:** Use **`npm run build`** as the build command (not `ng build`). The repo includes `vercel.json` so this is set automatically. Output is `dist/101523555-lab-test2-comp3133/browser`.
