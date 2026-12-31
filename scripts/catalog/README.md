# Verified static catalog tools

Build-time tools only. No HTTP server, credentials, database, or administrative endpoints. These tools independently verify the public signed Windows and Linux catalogs with the pinned public fingerprint, and update the static download snapshot. The site does not require API access at build time. Keep the public schema aligned with the API contract. Run `npm --prefix scripts/catalog ci`, `npm --prefix scripts/catalog test`, and `npm --prefix scripts/catalog run snapshot` from the site root.
