# Vendored browser assets

`index.html` no longer loads anything from a CDN. These are the pinned copies
that replaced the CDN tags.

| Path | Upstream | Version | License | SHA-256 |
|---|---|---|---|---|
| `tailwind/tailwind-3.4.16.js` | https://cdn.tailwindcss.com | 3.4.16 | MIT (`tailwind/LICENSE`) | `3f81aa7f6ecdb1acc14c202e513dfee00b6c7703cd81ce1be25bf5215a92e8cb` |
| `feather-icons/feather-4.29.2.min.js` | https://github.com/feathericons/feather | 4.29.2 | MIT (`feather-icons/LICENSE`) | `ea465ac6b69a037dc49fda6ab1c585f95725091eff4515df61db91d9d3c5e54e` |

Both are unmodified upstream builds. AOS and Font Awesome were removed: AOS
animated a single element and could hide the main card when its script failed,
and Font Awesome was used for one icon that now comes from Feather.

Verify with `sha256sum vendor/tailwind/*.js vendor/feather-icons/*.js`.

Tailwind's Play CDN build compiles CSS in the browser at load time. It behaves
like the CDN tag it replaced. Generate a static stylesheet if the browser-side
compile becomes a problem.
