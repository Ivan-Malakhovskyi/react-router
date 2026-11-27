# 🎮 Game Finder

A responsive React app for searching video games. Built with Vite, with
client-side routing, request cancellation, toast notifications, and a basic auth
context that protects private routes.

**Live demo:** https://ivan-malakhovskyi.github.io/react-router

## ✨ Features

- 🔎 **Game search** by title with results rendered as cards
- ⛔ **HTTP request cancellation** via `AbortController`, so stale requests
  never overwrite fresh results
- 🔐 **Basic auth** through React Context (login / logout, persisted session)
- 🛡️ **Private routes**: unauthenticated users are redirected away from
  protected pages
- 🔔 **Toast notifications** for errors, empty results and auth events
- ⏳ **Loading indicators** while data is being fetched
- 📱 **Fully responsive** layout (mobile, tablet, desktop)

## 🧰 Tech Stack

| Purpose       | Tool                                                                  |
| ------------- | --------------------------------------------------------------------- |
| Build tool    | [Vite](https://vitejs.dev/)                                           |
| UI            | [React](https://react.dev/)                                           |
| Routing       | [react-router](https://reactrouter.com/)                              |
| HTTP client   | [axios](https://axios-http.com/)                                      |
| Notifications | [react-hot-toast](https://react-hot-toast.com/)                       |
| Loader        | [react-loader-spinner](https://mhnpd.github.io/react-loader-spinner/) |
| Deployment    | [gh-pages](https://github.com/tschaub/gh-pages)                       |

## 📄 Pages & Routes

| Route           | Page         | Access  | Description                                     |
| --------------- | ------------ | ------- | ----------------------------------------------- |
| `/`             | Home         | Public  | Landing page with a short intro                 |
| `/about`        | About        | Public  | Information about the app                       |
| `/search_games` | search_games | Private | Search games by title (requires authentication) |
| `*`             | NotFound     | Public  | Fallback for unknown routes                     |

## 🔐 Authentication

Auth is implemented with React Context (`AuthContext` + `AuthProvider`) and is
intentionally **basic**:

- The context exposes `user`, `isAuthenticated`, `login()` and `logout()`.
- `PrivateRoute` checks `isAuthenticated`. If the user is not logged in, they
  are redirected to `/`.

> ⚠️ This is a client-side demo. Do not use it as real security: anything
> running in the browser can be bypassed. Real protection must be enforced on
> the server.

## 🛑 Request Cancellation

Each search creates an `AbortController`. When the query changes or the
component unmounts, the previous request is aborted:

```js
export const useFetchGames = () => {
  const [games, setGames] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const controller = useRef(null);

  useEffect(() => {
    if (controller.current) {
      controller.current.abort();
    }

    controller.current = new AbortController();

    const fetchGames = async () => {
      setLoading(true);
      setError(null);
      try {
        const resp = await getAll(controller);

        setGames(resp);
      } catch (error) {
        if (error.code !== "ERR_CANCELLED") {
          setError(error);
          console.log(error.message);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchGames();

    return () => {
      controller.current.abort();
    };
  }, []);
};
```

## 📁 Project Structure

```
src/
├── components/     # Reusable UI (Navigation, GameList, Loader, PrivateRoute...)
├── context/        # AuthContext & AuthProvider
├── pages/          # Home, About, SearchGames, NotFound
├── services/       # axios instance & API helpers
├── hooks/          # for reuse code
├── App.jsx
└── main.jsx
```

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/<Ivan-Malakhovskyi>/<react-router>.git
cd <react-router>

# 2. Install dependencies
npm install

# 3. Create .env in the project root
echo "VITE_API_KEY=<your_api_key>" > .env

# 4. Run the dev server
npm run dev
```

## 📜 Scripts

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run dev`     | Start the dev server                |
| `npm run build`   | Create a production build in `dist` |
| `npm run preview` | Preview the production build        |
| `npm run deploy`  | Publish `dist` to GitHub Pages      |

## 🌍 Deployment (GitHub Pages)

1. Set the base path in `vite.config.js`:

   ```js
   export default defineConfig({
     plugins: [react()],
     base: "/<repo-name>/",
   });
   ```

2. Pass the same base to the router:

   ```jsx
   <BrowserRouter basename="/<repo-name>">
   ```

3. Add scripts to `package.json`:

   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

4. Run `npm run deploy`.

> 💡 GitHub Pages has no server-side routing, so a hard refresh on
> `/searchGames` returns a 404. Fix it with `HashRouter`, or by copying
> `index.html` to `404.html` after the build.

## 📱 Responsiveness

The layout uses a mobile-first approach with media queries (breakpoints:
`480px`, `768px`, `1200px`), and game cards reflow from 1 column on mobile to a
multi-column grid on desktop.

## 🔮 Possible Improvements

- Debounce the search input
- Pagination or infinite scroll
- Persist auth and search state between sessions
- Unit tests (Vitest + React Testing Library)

## 📝 License

MIT © <your name>
