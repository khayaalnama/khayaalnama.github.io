# Khayaalnama

Upload the CONTENTS of this folder to the root of khayaalnama/khayaalnama.github.io on main. Keep the _layouts, _posts and assets folders intact. Pages source: Deploy from a branch, main, / (root). Check Actions for deployment status.

To publish: create a file in _posts named YYYY-MM-DD-your-title.md. Copy the front matter from an existing post, change title, description, category and body. Use a current or past date. Posts appear automatically on home and Reflections pages. Search filters title, category and description. Draft writings and poetry translations require author review and attribution verification before public release. Dates are sample publication dates. Fonts load from Google Fonts with local serif fallbacks. Dark mode is saved locally when supported. No analytics or newsletter backend is included.

Assign each new post a unique permanent khayaal number in front matter, e.g. khayaal: "004". Keep existing numbers unchanged.

## Consolidated source snapshot
This archive combines the final editorial design, Firebase Ready engagement scripts, the first three finalized posts, and the final glossary/poetry article update. Khayaal 011 is retained with published: false. No article text has been edited during consolidation.

External runtime dependencies: Google Fonts (Cormorant Garamond, Lora, Noto Serif Devanagari, Noto Nastaliq Urdu) and Firebase Web SDK 11.10.0 from gstatic. They are referenced by the original CSS and JavaScript; font binaries and SDK binaries are not bundled. GitHub Pages provides Jekyll and Liquid rendering. Internet access is needed for remote fonts and engagement. The existing Firebase public web configuration is included; no database export or administrative credentials are included. See setup/ for rules and setup notes; the existing project does not need to be recreated. Do not publish setup/ as website content.
