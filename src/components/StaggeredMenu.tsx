import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

interface Item { label: string; href: string }

export function StaggeredMenu({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        aria-label="Toggle menu"
        onClick={() => setOpen((v) => !v)}
        className="relative z-[60] grid h-10 w-10 place-items-center rounded-full border border-border bg-card/70 backdrop-blur-md transition-colors hover:bg-accent"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "m"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/20 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ clipPath: "circle(0% at 100% 0%)" }}
              animate={{ clipPath: "circle(150% at 100% 0%)" }}
              exit={{ clipPath: "circle(0% at 100% 0%)" }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="absolute inset-y-0 right-0 w-full md:w-[40%] lg:w-1/3 bg-background/95 backdrop-blur-xl border-l border-border/40 shadow-2xl"
            >
              <div className="absolute inset-0 bg-gradient-hero opacity-20 pointer-events-none" />
              <div className="relative flex h-full flex-col justify-center px-8 sm:px-16">
                {items.map((it, i) => (
                  <motion.a
                    key={it.label}
                    href={it.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 60, opacity: 0 }}
                    transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="group block overflow-hidden border-b border-border/40 py-4 sm:py-6"
                  >
                    <span className="flex items-baseline gap-4 text-4xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-4 sm:text-6xl">
                      <span className="text-xs uppercase tracking-widest text-primary">0{i + 1}</span>
                      <span className="group-hover:text-gradient">{it.label}</span>
                    </span>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}