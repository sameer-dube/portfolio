import { type ReactNode } from "react";

interface LogoLoopProps {
  items: { label: string; icon?: ReactNode }[];
  speed?: string;
}

export function LogoLoop({ items, speed = "30s" }: LogoLoopProps) {
  const doubled = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div
        className="flex w-max gap-16 animate-logo-scroll"
        style={{ animationDuration: speed }}
      >
        {doubled.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-muted-foreground transition-colors hover:text-primary"
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}