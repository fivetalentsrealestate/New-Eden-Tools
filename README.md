# New Eden Tools

Free tools for EVE Online that run in any browser, install on your phone like an app, and can also run as Windows desktop apps.

**▶ Use them now:** https://fivetalentsrealestate.github.io/New-Eden-Tools/

| | App | What it does |
|---|---|---|
| <img src="apps/market-finder/icon-192.png" width="48"> | **[Market Finder](https://fivetalentsrealestate.github.io/New-Eden-Tools/market/)** | Search any item and see every buy/sell order in New Eden, with jump counts from your current system. |
| <img src="site/mining/icon-192.png" width="48"> | **[Mining Guide](https://fivetalentsrealestate.github.io/New-Eden-Tools/mining/)** | Where every ore, moon ore, ice and gas spawns (high, low, null, wormhole, Pochven), what it refines into and is worth, a system lookup, and a question box that answers on the page. |
| <img src="apps/eve-jump-planner/renderer/icon-192.png" width="48"> | **[EVE Jump Planner](https://fivetalentsrealestate.github.io/New-Eden-Tools/jump/)** | Capital **jump drive** planner with a fuel calculator (per hull, Jump Fuel Conservation, m³ and ISK), fatigue estimates, cyno rules, a New Eden map with live sovereignty, traffic and danger ratings, and your own pilots' live locations. |
| <img src="apps/eve-gate-planner/renderer/icon-192.png" width="48"> | **[Gate Planner](https://fivetalentsrealestate.github.io/New-Eden-Tools/gates/)** | **Stargate** route planner with the in-game autopilot settings: Shorter / Safer / Less Secure, security penalty, jump bridges, pod-kill / Triglavian / EDENCOM avoidance, waypoints, plus live traffic, danger ratings for every system on the route and your own pilots on the map. |
|  | **[Character Export](https://fivetalentsrealestate.github.io/New-Eden-Tools/export/)** | Log in with your characters through CCP's official EVE login (PKCE, no secret) and download their skills, assets, locations, PI colonies, clones, wallet, industry jobs and market orders as a JSON file. Runs entirely in your browser. Needs your own app's Client ID from developers.eveonline.com, with `https://fivetalentsrealestate.github.io/New-Eden-Tools/export/` as the callback URL. |

**Map and market data refresh automatically.** Every Tuesday (after CCP's usual patch window), and on every update, the website rebuilds its map from CCP's Static Data Export, so new stargates such as Fractured Skies' Renyn–Jufvitte and Ienakkamon–T-LIWS links show up in the planners, and the Market Finder's systems, gates and item list come from the same download. In the desktop apps, click **Update map data** to pull the latest map.

## On your phone

Open any tool from the link above, then:

- **iPhone / iPad (Safari):** Share → **Add to Home Screen**
- **Android (Chrome):** ⋮ menu → **Install app**

It opens full-screen with its own icon and remembers your settings. On the maps you can drag to pan, pinch to zoom, and tap a system. Swipe up the bottom panel for the planner.

## On Windows (desktop app with a desktop icon)

**[⬇ Download the installers](https://github.com/fivetalentsrealestate/New-Eden-Tools/releases/latest)**: pick *EVE-Jump-Planner-Setup*, *EVE-Gate-Planner-Setup*, *New-Eden-Market-Finder-Setup* or *New-Eden-Mining-Guide-Setup* under **Assets** and double-click it. Windows may say "Windows protected your PC", because the installer isn't code-signed. Click **More info → Run anyway**.

To build them yourself instead, you'll need [Node.js LTS](https://nodejs.org):

```
cd apps/eve-jump-planner    # or apps/eve-gate-planner
npm install
npm start                   # run it
npm run dist                # build an installer with a desktop icon
```

Full instructions: [EVE Jump Planner](apps/eve-jump-planner/README.md) · [Gate Planner](apps/eve-gate-planner/README.md)

**The desktop apps update themselves** (v1.4.0 and later). On startup, and every few hours, each app checks the latest GitHub release for a newer version, downloads it in the background and offers to restart. Choose *Later* and it installs when you close the app. The planners also refresh their map from the website when it's more than a week old, and the desktop Market Finder and Mining Guide open the live website version, so they are always current (each falls back to a built-in copy when offline).

**One push updates everything.** Every push to `main` rebuilds the website. If a desktop app changed, GitHub also builds all three installers on Windows and attaches them, plus each app's update file, to the release named after the version in `apps/eve-jump-planner/package.json`. To publish a new version that the installed apps pick up, set the same version on all three apps with `npm run set-version -- 1.4.1` and push.

## How it's built

```
apps/
  market-finder/        single-page web app
  eve-jump-planner/
    renderer/           the app UI (used by both the website and the desktop app)
    main.js, lib/       desktop (Electron) wrapper
  eve-gate-planner/     same layout as eve-jump-planner
site/                   landing page
scripts/build-site.js   assembles the website and builds the map data
.github/workflows/      publishes to GitHub Pages
```

- **Website hosting:** GitHub Pages, free. Every push to `main` rebuilds and republishes the site automatically, and it also rebuilds every Tuesday to pick up new map data after patches.
- **Map data:** built from CCP's official [Static Data Export](https://developers.eveonline.com/docs/services/static-data/) during the site build, so it's never out of date for long.
- **Live data:** sovereignty, kills and market orders come straight from CCP's public [ESI API](https://developers.eveonline.com/docs/services/esi/overview/) in the user's browser. There's no server to run and no login.
- **Web vs desktop:** the same UI code runs in both. On the web, `renderer/web-api.js` stands in for the desktop app's background process.

### Working on it locally

```
npm install
npm test                 # route planner tests
npm run build            # builds _site/ (downloads CCP's static data, ~1 min)
npm run preview          # http://localhost:8080
```

## License

MIT. See [LICENSE](LICENSE).

EVE Online and all related names, images and data are trademarks and property of CCP hf. These tools are not affiliated with or endorsed by CCP Games.
