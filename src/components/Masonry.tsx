import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

interface MasonryItem {
  title: string;
  description: string;
  image: string;
  tag: string;
  height: "short" | "tall" | "medium";
}

export function Masonry({ items }: { items: MasonryItem[] }) {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Calculate the transform purely via CSS calc to avoid JS measurement issues on mount.
  // This ensures we always scroll exactly to the end of the content.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "calc(-100% + 100vw)"]);

  return (
    <div ref={targetRef} className="relative h-[400vh] bg-background z-20">
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden py-16">
        <div className="mx-auto w-full max-w-7xl px-6 mb-12 shrink-0">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-primary">Assosiate Projects</span>
              <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
                Things I've made <span className="text-gradient">recently.</span>
              </h2>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              Full archive <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <motion.div style={{ x }} className="flex gap-8 px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] w-max items-center">
          {items.map((item, i) => (
            <div
              key={i}
              className="group relative flex-none w-[90vw] sm:w-[800px] overflow-hidden rounded-3xl border border-border bg-card shadow-elegant transition-all hover:border-primary/40 hover:shadow-glow"
            >
              <div className="relative w-full overflow-hidden h-[32rem] sm:h-[40rem]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
                <span className="absolute left-6 top-6 rounded-full bg-background/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                <h3 className="text-3xl font-bold text-white drop-shadow-md">{item.title}</h3>
                <p className="mt-3 text-base text-gray-200 drop-shadow-sm max-w-lg">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}