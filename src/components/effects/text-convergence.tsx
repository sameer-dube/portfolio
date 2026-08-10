import React, { useRef, useMemo } from 'react';
import { motion, useInView } from 'motion/react';

interface TextConvergenceProps {
  text: string;
  className?: string;
  bgColor?: string;
  textColor?: string;
}

export default function TextConvergence({
  text,
  className = "",
  bgColor = "bg-transparent",
  textColor = "text-inherit",
}: TextConvergenceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const words = useMemo(() => text.split(' '), [text]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: () => ({
      opacity: 0,
      filter: "blur(12px)",
      y: (Math.random() - 0.5) * 150,
      x: (Math.random() - 0.5) * 150,
      rotate: (Math.random() - 0.5) * 20,
      scale: 0.4 + Math.random() * 0.6,
    }),
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      x: 0,
      rotate: 0,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
        mass: 0.5,
      },
    },
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center p-8 md:p-16 overflow-hidden rounded-3xl ${bgColor} ${className}`}
    >
      <motion.p
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className={`text-center font-medium leading-relaxed tracking-tight ${textColor} text-xl sm:text-2xl md:text-3xl lg:text-4xl max-w-5xl mx-auto`}
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            custom={i}
            variants={wordVariants}
            className="inline-block mr-[0.25em]"
            style={{ willChange: "transform, filter, opacity" }}
          >
            {word}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
