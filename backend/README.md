# TypeError API

Read-only backend for the official Windows and Linux releases. It verifies the signed distribution catalog and pinned public key fingerprint before returning the newest official installer. The legacy channel is ignored. No accounts, database, tracking or profile collection. The hosting provider may retain technical request logs.

Run locally: `cd backend && npm install && npm test && npm start`.
Container: `docker build -t typeerror-api backend`, then `docker run --rm -p 8080:8080 typeerror-api`.

Endpoints: GET /api/health, GET /api/releases. The latter retains release for Windows and adds releases for all platforms, with linuxStatus for the separate Linux channel. It returns release:null when Windows is pending, or HTTP 503 if verification fails.

GitHub Pages builds a verified static snapshot using the same module. The production API is https://typeerror-api.vercel.app. The Pages workflow defaults to this verified origin; PUBLIC_TYPEERROR_API may override it with another approved Vercel origin. The static site works without the API. Download binaries remain in software-releases; the backend never proxies or executes them. No keys or secrets needed.
