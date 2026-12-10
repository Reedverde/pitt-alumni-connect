import { useEffect, useState } from "react";

/** A compact, reopenable guide, not a second signup or attendance prompt. */
export function FloatingBoardKey({ showAttendance, onFindName }: {
  showAttendance: boolean;
  onFindName: () => void;
}) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const board = document.getElementById("board")?.closest("main");
    if (!board) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    observer.observe(board);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  const items = [
    { label: "Claimed their name", border: "var(--pitt-royal)", bg: "transparent", color: "var(--pitt-royal)", dashed: false },
    { label: "Not claimed yet", border: "var(--chalk)", bg: "transparent", color: "var(--steel-ink)", dashed: false },
    { label: "No contact info on file", border: "var(--chalk)", bg: "transparent", color: "var(--steel-ink)", dashed: true },
    { label: "In memoriam", border: "var(--sabah-black)", bg: "var(--sabah-black)", color: "var(--pure-white)", dashed: false },
    ...(showAttendance ? [
      { label: "Coming this year", border: "var(--pitt-gold)", bg: "var(--pitt-gold)", color: "var(--sabah-black)", dashed: false },
      { label: "Maybe this year", border: "var(--pitt-gold)", bg: "transparent", color: "var(--steel-ink)", dashed: false },
    ] : []),
  ];

  return (
    <aside aria-label="Board guide" className="fixed right-3 bottom-3 z-40 max-w-[calc(100vw-24px)] md:right-5 md:bottom-5">
      {open ? (
        <div className="w-[310px] max-w-full overflow-y-auto rounded-2xl p-4 shadow-lg" style={{ maxHeight: "min(520px, 65dvh)", background: "var(--pure-white)", border: "1px solid var(--chalk)", color: "var(--steel-ink)" }}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="label-caps" style={{ color: "var(--pitt-royal)" }}>Board key</h3>
            <button type="button" aria-label="Dismiss board key" onClick={() => setOpen(false)} className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full" style={{ border: "1px solid var(--chalk)", fontSize: 20 }}>×</button>
          </div>
          <ul className="mt-2 space-y-2">
            {items.map((item) => (
              <li key={item.label} className="flex items-center gap-2" style={{ fontSize: 13 }}>
                <span aria-hidden="true" className="inline-block h-4 w-8 shrink-0 rounded-full" style={{ background: item.bg, border: `1.5px ${item.dashed ? "dashed" : "solid"} ${item.border}` }} />
                <span style={{ color: item.color === "var(--pure-white)" ? "var(--steel-ink)" : item.color }}>{item.label}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 border-t pt-3" style={{ borderColor: "var(--chalk)", fontSize: 13, lineHeight: 1.45 }}>
            <p className="font-semibold">Help keep our board up to date.</p>
            <p className="mt-1">Claim or add your name. Help organizers add a missing teammate and their email.</p>
            <p className="mt-2">Sign in and tap a dashed name to share contact info privately.</p>
            <p className="mt-2">Know a teammate who passed away? Tell an organizer privately for respectful review.</p>
            <p className="mt-2">It works best when we all help keep it current.</p>
            <button type="button" onClick={onFindName} className="mt-3 min-h-11 cursor-pointer rounded-full px-4 font-semibold" style={{ color: "var(--pitt-royal)", border: "1px solid var(--pitt-royal)" }}>Find or add my name</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} aria-label="Open board key" className="min-h-11 cursor-pointer rounded-full px-4 text-sm font-semibold shadow-sm" style={{ color: "var(--pitt-royal)", background: "var(--pure-white)", border: "1px solid var(--pitt-royal)" }}>Board key & help</button>
      )}
    </aside>
  );
}
