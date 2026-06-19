# AhangShansi (آهنگ‌شانسی)

A minimal single‑page web app that gives you a random full‑length, freely‑licensed track at the click of a button.

- **Frontend** – vanilla HTML, CSS, JavaScript (no frameworks, no build tools).
- **Backend** – Cloudflare Worker that proxies the Jamendo API so the client never sees the API key.
- **UI** – Persian (Farsi) text, right‑to‑left layout, dark theme, responsive.

---

## Table of Contents

1. [Demo](#demo)
2. [Project Structure](#project-structure)
3. [Getting a Jamendo API Client ID](#getting-a-jamendo-api-client-id)
4. [Deploying the Cloudflare Worker](#deploying-the-cloudflare-worker)
5. [Running the Frontend](#running-the-frontend)
6. [How It Works](#how-it-works)
7. [License](#license)

---

## Demo

Open `index.html` in a browser **or** host the folder on GitHub Pages. Click the button and a random track will start playing.

---

## Project Structure

```
ahangshansi/
├─ index.html      # HTML markup (Farsi, RTL, Vazirmatn font)
├─ style.css       # Dark theme, responsive layout, accent colour
├─ script.js       # Calls the Worker, handles UI states
└─ worker.js       # Cloudflare Worker – proxy to Jamendo API
```

---


## How It Works

### Frontend (`script.js`)
- When the user clicks **"یه آهنگ شانسی بده"**, the script disables the button, shows a loading label, and fetches `GET /random-track` from the Worker.
- On success the JSON payload contains `title`, `artist`, `audioUrl`, and `albumArt`. The script updates the UI and starts playback via an `<audio>` element.
- On failure a friendly Persian error message is shown with a **Retry** button.

### Backend (`worker.js`)
- The Worker receives a request at `/random-track`.
- It reads the secret `JAMENDO_CLIENT_ID` from the environment (`env.JAMENDO_CLIENT_ID`).
- A random `offset` (0‑200 000) and a small `limit` (10) are used to request a batch of tracks from Jamendo:
  ```
  https://api.jamendo.com/v3.0/tracks?client_id=…&limit=10&offset=…&audioformat=mp31&include=musicinfo,stats,licenses&groupby=artist_id
  ```
- One track is chosen at random from the batch and a trimmed JSON object is returned.
- CORS headers (`Access-Control-Allow-Origin: *`) allow the static site to call the Worker from any origin.
- Errors (missing secret, API failure, empty results) are caught and returned as `{ error: "…" }` with a 500 status.

---

## License

The code in this repository is released under the **MIT License**. The music itself is provided by Jamendo under the **Creative Commons Attribution‑ShareAlike 4.0 International (CC‑BY‑SA)** license – see the Jamendo terms for details.

---

*Happy listening!* 🎧
