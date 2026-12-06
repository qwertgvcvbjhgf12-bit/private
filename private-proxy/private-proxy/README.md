# Private Search (Ultraviolet + Wisp)

Browser proxy: the page stays on your URL while sites load in an iframe.

- `frontend/`  static site (GitHub Pages)
- `backend/`   tiny Wisp server (Render / Fly / Railway / any VPS)

## Deploy
1. **Backend**: create a new Web Service on Render from this repo.
   Root directory `backend`, build `npm install`, start `npm start`.
   Your URL will look like `https://xyz.onrender.com`.
2. **Frontend**: edit `frontend/config.js`:
   `window.WISP_URL = "wss://xyz.onrender.com/wisp/";`
3. Push to GitHub, then Settings -> Pages -> Source: **GitHub Actions**.
4. Visit `https://<you>.github.io/<repo>/`.

Free Render services sleep when idle; the first search after a while is slow.
Run locally: `cd backend && npm i && npm start`, set `WISP_URL = "ws://localhost:5001/wisp/"`,
then `npx serve frontend` (service workers work on localhost).
