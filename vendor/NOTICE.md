# Vendored browser assets

`index.html` loads only files from this repository. These copies replace the
CDN tags it used to reference.

| Path | Upstream | Version | License | SHA-256 |
|---|---|---|---|---|
| `tailwind/tailwind-3.4.16.js` | https://cdn.tailwindcss.com | 3.4.16 | MIT (`tailwind/LICENSE`) | `3f81aa7f6ecdb1acc14c202e513dfee00b6c7703cd81ce1be25bf5215a92e8cb` |
| `feather-icons/feather.min.js` | https://github.com/feathericons/feather | 4.29.2 | MIT (`feather-icons/LICENSE`) | `ea465ac6b69a037dc49fda6ab1c585f95725091eff4515df61db91d9d3c5e54e` |

Files are unmodified upstream builds. AOS and Font Awesome were dropped rather
than vendored: the page used AOS for one fade-in and Font Awesome for a single
icon, which now uses the vendored Feather set.

Re-verify with `sha256sum vendor/tailwind/*.js vendor/feather-icons/*.js`.

Tailwind's Play CDN build compiles CSS in the browser at load time. It behaves
like the CDN tag it replaces but is not intended for high-traffic production
sites; generate a static stylesheet if that becomes a concern.
