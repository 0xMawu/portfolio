import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CornerDownLeft, Search } from "lucide-react";
import { email, projects } from "@/lib/portfolio";

type Item = { label: string; hint: string; run: () => void };

/** ⌘K overlay that jumps to a section, a project, or the mail client. */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(() => {
    const jump = (id: string, label: string, hint: string): Item => ({
      label,
      hint,
      run: () => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        onClose();
      },
    });

    return [
      jump("work", "Selected Work", "section"),
      jump("stack", "What I build with", "section"),
      jump("about", "How I work", "section"),
      jump("contact", "Contact", "section"),
      ...projects.map((project) => ({
        label: project.title,
        hint: project.period,
        run: () => {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" });
          onClose();
        },
      })),
      {
        label: "Email me",
        hint: email,
        run: () => {
          window.location.href = `mailto:${email}`;
          onClose();
        },
      },
    ];
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery("");
    setActive(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActive((value) => (results.length ? (value + 1) % results.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActive((value) => (results.length ? (value - 1 + results.length) % results.length : 0));
      } else if (event.key === "Enter") {
        event.preventDefault();
        results[active]?.run();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, active, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-70 flex items-start justify-center px-4 pt-[18vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <button
            type="button"
            aria-label="Close command menu"
            onClick={onClose}
            className="absolute inset-0 bg-foreground/25 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-label="Jump to"
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-popover shadow-[0_40px_90px_-40px_rgba(0,0,0,0.5)]"
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search className="size-4 text-muted-foreground" strokeWidth={1.75} />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActive(0);
                }}
                placeholder="Jump to a section, project or email…"
                className="w-full bg-transparent font-mono text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                esc
              </kbd>
            </div>

            <ul className="max-h-[45vh] overflow-y-auto p-2">
              {results.length === 0 && (
                <li className="px-3 py-6 font-mono text-xs text-muted-foreground">Nothing matches that.</li>
              )}
              {results.map((item, index) => (
                <li key={`${item.label}-${index}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-left transition-colors ${
                      index === active ? "bg-marker/70 text-foreground" : "text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <span className="font-mono text-[13px]">{item.label}</span>
                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      {item.hint}
                      {index === active && <CornerDownLeft className="size-3" />}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
