# Sub-Store (vendored)

Upstream: https://github.com/sub-store-org/Sub-Store
Version: 2.44.33 — pinned release tag, not `latest`
License: GNU Affero General Public License v3.0 only. Full text in `LICENSE`.
Corresponding source: https://github.com/sub-store-org/Sub-Store/tree/2.44.33

Files are unmodified build artifacts from that release:

| File | SHA-256 |
|---|---|
| `sub-store-0.min.js` | `db5c2d6002ea7253dc558f35399cd25599e19973cf507587f000010a7cc6dbed` |
| `sub-store-1.min.js` | `e327d7484673e00c9e04ff6c345b7f7699a79b4caf294eea85eafbc0cd84207b` |
| `cron-sync-artifacts.min.js` | `a7f49497cf3b60f96d6247b106df23b7966bf27e0a100f29411032e05807a961` |

Verify with `sha256sum vendor/sub-store/*.min.js`. To update, replace all three
files from one release tag and update this table — never mix versions.

## Licence effect

AGPL-3.0 covers these files. Redistributing them here means this repository
carries that obligation for them: a modified version must be published under
AGPL-3.0, and users interacting with the software over a network must be
offered its source. Serving the upstream build unmodified while linking to the
tag above is the simplest way to stay compliant.

## What it sees

These scripts run only on `sub.store` requests. They do not see traffic from
Locket, Spotify, YouTube or any other MITM host in `All_In_One.conf`.
