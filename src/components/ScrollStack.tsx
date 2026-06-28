import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";

interface StackItem {
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  color: string;
  image?: string;
}

function StackCard({ item, i, total, progress }: { item: StackItem; i: number; total: number; progress: any }) {
  const start = i / total;
  const end = (i + 1) / total;
  const scale = useTransform(progress, [start, end], [1, 0.94 - (total - i - 1) * 0.015]);
  const y = useTransform(progress, [start, 1], [0, -20 * (total - i - 1)]);
  
  // Parallax and zoom calculations for the image
  const imgY = useTransform(progress, [start, end], ["-8%", "8%"]);
  const imgScale = useTransform(progress, [start, end], [1.1, 1.25]);

  return (
    <motion.div
      style={{ scale, y, top: `calc(7rem + ${i * 2.5}rem)` }}
      className="sticky mx-auto w-full max-w-5xl"
    >
      <div
        className="relative overflow-hidden rounded-[2rem] border border-white/10 p-8 md:p-12 shadow-elegant backdrop-blur-md transition-all duration-300 hover:border-white/20"
        style={{ background: item.color }}
      >
        {/* Soft internal gradient shine */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 justify-between">
          {/* Left Column: Details */}
          <div className="flex-1 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner backdrop-blur-sm transition-transform hover:scale-110">
                {item.icon}
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">{item.subtitle}</span>
                <h3 className="mt-1 text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">{item.title}</h3>
              </div>
            </div>
            <p className="text-base md:text-lg leading-relaxed text-white/80">{item.description}</p>
          </div>

          {/* Right Column: Image with Scroll Animations */}
          {item.image && (
            <div className="w-full md:w-[48%] aspect-[4/3] rounded-2xl overflow-hidden relative border border-white/10 shadow-2xl">
              <motion.img
                src={item.image}
                alt={item.title}
                style={{ y: imgY, scale: imgScale }}
                className="absolute inset-0 h-[120%] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/10 pointer-events-none" />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ScrollStack({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 55,
    damping: 18,
    mass: 0.15,
    restDelta: 0.001
  });

  return (
    <div ref={ref} className="relative" style={{ height: `${items.length * 90}vh` }}>
      <div className="space-y-12 h-full">
        {items.map((item, i) => (
          <StackCard key={i} item={item} i={i} total={items.length} progress={smoothProgress} />
        ))}
      </div>
    </div>
  );
}