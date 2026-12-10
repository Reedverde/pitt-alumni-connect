<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep post-claim navigation in `src/lib/claim-flow.ts`, driven by the published edition's season phase, so off-season claims never prompt for past RSVPs.

- Public photo policies call `is_admin()` for organizer exceptions; preserve anonymous EXECUTE permission on that boolean helper without broadening photo or storage policies.

- Board profile colors use `boardPersonForSeason` for both players and coaches so historical attendance never appears as current.
- Keep the floating board key in `FloatingBoardKey.tsx`, visible only alongside the board, with reopenable dismissal and no exposed contact addresses.
