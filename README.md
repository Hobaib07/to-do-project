# Tidewatch – To-do App

**What it does:** loads 10 tasks from the API, shows them on the page, and lets you add, complete, delete and filter tasks. A water gauge fills up as you finish tasks. Changes live in memory only; a refresh reloads from the API.

- **Public API used:** DummyJSON (`https://dummyjson.com/todos?limit=8`), which requires no API key.

**Files:**
- `js/api.js` – fetches the tasks and returns clean `{ id, title, completed }` objects. It never touches `document`.
- `js/ui.js` – builds and updates the HTML (list, count, gauge, messages). It never calls `fetch`.
- `js/main.js` – the only file that imports the other two; it holds the data and calls `render()` after every change.

**Run it:** open the folder in VS Code and use Live Server (address starts with `http://127.0.0.1`). It will not work by double-clicking `index.html`, because ES modules are blocked on `file://`.
