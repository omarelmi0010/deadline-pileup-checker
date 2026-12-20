# Deadline Pile-Up Checker

A small Next.js app. It helps a student see when many deadlines fall in the same week.
The student adds deadlines with the hours of work needed. The app adds the hours for each week. If the work is more than the free hours, the week shows a red warning.

## How to run

1. Run `npm install`
2. Run `npm run dev`
3. Open http://localhost:3000

## Routes

| Route | What it shows |
| --- | --- |
| `/` | Home page. Shows the number of deadlines, the total hours and a tip. |
| `/deadlines` | Add a new deadline. See the list. Remove a deadline. |
| `/weeks` | One card for each week. A red card means too much work. |
| `/weeks/[week]` | Dynamic route. Shows the tasks of one week. |

## Components

| Component | What it does |
| --- | --- |
| `NavBar` | Links to each page. Highlights the active page. Has the light and dark button. |
| `Footer` | Shows a short text at the bottom of every page. |
| `Card` | A compound component. It has `Card.Header`, `Card.Body` and `Card.Footer`. The `variant` prop changes the color. |
| `WeekCard` | Uses `Card` to show one week. It turns red when the work is more than the free hours. |
| `DeadlineForm` | A form to add a deadline. It keeps the typed text in state. |
| `DeadlineList` | Shows all deadlines. Each one has a Remove button. |
| `TipBox` | A button that shows or hides a tip. |

## State management

- The main state is in `pages/_app.js`: `deadlines`, `freeHours` and `theme`.
- `_app.js` sends the state to every page as props.
- Pages send data down to components with props. Components call functions like `onAdd` and `onRemove` to change the state in the parent (lifting state up).
- `useEffect` saves the data in `localStorage`. It loads the data again when the app starts. So the data stays after a refresh.
- Small states stay inside the component that needs them. Examples: the form text in `DeadlineForm` and `showTip` in `TipBox`.

## Styling

- CSS Modules are used for `NavBar`, `Footer`, `Card`, `DeadlineForm` and `DeadlineList`.
- `styles/globals.css` has the base styles and the dark theme.
- Conditional styling: the `Card` color depends on a prop, the active link has a yellow line, and the page changes with the theme state.
- The layout works on desktop and mobile.

## Folders

- `components/` - the reusable parts
- `pages/` - the routes
- `helpers/` - helper functions (`weekHelpers.js`) and placeholder API functions (`api.js`)
- `public/assets/` - assets
- `styles/` - global CSS
- `screenshots/` - screenshots for submission

## Placeholder API functions

`helpers/api.js` has `fetchDeadlines`, `saveDeadline` and `deleteDeadline`. They are placeholders. Phase 3 can connect them to a real server.

## Optimization

- Code splitting: Next.js makes a small separate file for each page. The build shows this for `/`, `/deadlines`, `/weeks` and `/weeks/[week]`.
- Lazy loading: the `TipBox` on the Home page is loaded with `next/dynamic`. It loads after the first page code. While it loads, the page shows "Loading...".
