# BMON homepage preview

This static page lives in the REA repository on branch `bmon-website`, checked out in the BMON Website worktree. Serve the `bmon` directory as the site root to preview the homepage independently.

From the worktree root, run `python3 -m http.server 8765 --bind 127.0.0.1 --directory bmon` and open [the local homepage](http://127.0.0.1:8765/).

## Reference analysis

| Reference | What works | How the BMON preview applies it |
| --- | --- | --- |
| [HighLevel campaign page](https://www.gohighlevel.com/paid-ad-fb-3224a6) | The dark hero concentrates attention on a short positioning statement, one high-contrast trial action and a visual showing the product. | Use a dark, asymmetrical BMON hero with a mint trial button, two secondary actions and the original BMON ranking illustration in a side-by-side layout. Stack the actions and visual on narrow screens. |
| [LoudFace homepage](https://www.loudface.co/) | Oversized numbers communicate the result before the reader needs to interpret the chart. The company name, measurement and dates supply context. | Use three fixed charts near the bottom. Each includes a prominent figure, its measured outcome, its dates and a link to the underlying case study. The lines connect selected published measurements. |
| [BMON homepage](https://www.bmon.ai/) | The ranking animation illustrates the local search offer. Testimonials and the explainer add customer and product context. | Place the animation in the hero, the testimonial list directly below, and the original explainer before the three charts. |

The page follows [Vercel’s Web Interface Guidelines](https://vercel.com/design/guidelines) for semantic structure, visible keyboard focus, touch targets, responsive layout and reduced motion. The ranking loop uses an optimized MP4 of the original BMON GIF with a still and a pause control. The YouTube player loads on demand.

## Preview content

- The three figures are the LoudFace, Transalis and Genie Teacher examples from the reference. Replace with sourced BMON measurements before using this section as BMON social proof.
- The three testimonial excerpts come from the current BMON homepage. Confirm their attribution and gather any additional reviews before publishing.
- Trial and audit buttons open prefilled emails to BMON support. Replace with the dedicated signup and audit destinations when available. Demo uses the booking URL already wired in the REA project.
- This preview includes a `noindex` meta tag. Remove it when releasing the approved public page with its final URL and metadata.
