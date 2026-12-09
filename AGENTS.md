<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- All portfolio copy and data live in `src/content/portfolio.ts`; components never hard-code it. Why: one place to update the profile.
- Design tokens (colors, type scale, easing, frame width) live in `src/styles.css`; components use token classes only. Why: keeps the black architectural theme consistent.
- Entrance animations use `data-reveal` attributes driven by CSS under `html.js`, not Motion `initial` props. Why: content must stay visible when scripts fail. Motion is for scroll-linked and interactive effects.
- Page sections are separate components in `src/components/portfolio/`, wrapped in `Frame` and separated by `Divider`. Why: the frame lines and markers must stay identical everywhere.

- Project repository and optional credential URLs live in portfolio content; render external links only when supplied or publicly verified. Why: avoid invented destinations.
- Decorative hero motion uses a deterministic SVG lattice with CSS signal paths and a reduced-motion override. Why: keep animation coherent, lightweight and SSR-safe.
