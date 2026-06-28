import { motion } from "motion/react";

interface MasonryItem {
  title: string;
  description: string;
  image: string;
  tag: string;
  height: "short" | "tall" | "medium";
}

const heights = {
  short: "h-64",
  medium: "h-80",
  tall: "h-[28rem]",
};

export function Masonry({ items }: { items: MasonryItem[] }) {
  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
          className="group mb-6 break-inside-avoid overflow-hidden rounded-3xl border border-border bg-card shadow-elegant transition-all hover:border-primary/40 hover:shadow-glow"
        >
          <div className={`relative w-full overflow-hidden ${heights[item.height]}`}>
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60" />
            <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-wider text-primary backdrop-blur-sm">
              {item.tag}
            </span>
          </div>
          <div className="p-6">
            <h3 className="text-xl font-bold">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}