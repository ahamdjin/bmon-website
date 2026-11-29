# GoHighLevel landing page preview

This snapshot reproduces the published [GoHighLevel campaign landing page](https://www.gohighlevel.com/paid-ad-fb-3224a6) as captured on November 28, 2026. The original markup and design sit beside the BMON draft in the REA worktree, with source attribution retained in the page footer.

From this directory, run `python3 -m http.server 8766 --bind 127.0.0.1` and open [the local preview](http://127.0.0.1:8766/).

The preview uses the original hosted styles, fonts, images, and videos. `preview.js` restores the page controls on the static copy. Trial calls to action open the official HighLevel page, where its signup and payment flows are hosted. The local preview excludes checkout and tracking scripts.

The hero is followed by the [original LoudFace results charts](https://www.loudface.co/), before the HighLevel stats. The `results/` folder contains the captured SVGs and the styles, fonts, and artwork they use. The first cards are LoudFace, Transalis, and Genie Teacher. Chart cards link to their original case studies.
