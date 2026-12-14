import { FOCUS_2027 } from "@/data/programs";

export default function Focus2027() {
  const items = [...FOCUS_2027, ...FOCUS_2027];
  return (
    <section aria-label="2027 집중 주제" className="border-y border-border bg-primary text-black overflow-hidden">
      <div className="relative flex items-center">
        <div className="shrink-0 z-10 bg-black text-primary font-mono text-xs md:text-sm font-bold tracking-[0.2em] px-5 md:px-8 py-4">
          2027 FOCUS
        </div>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max animate-[focus-marquee_30s_linear_infinite] motion-reduce:animate-none">
            {items.map((t, i) => (
              <span
                key={`${t}-${i}`}
                aria-hidden={i >= FOCUS_2027.length ? "true" : undefined}
                className="flex items-center gap-6 px-6 py-4 text-base md:text-lg font-extrabold whitespace-nowrap"
              >
                {t}
                <span className="text-black/40">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
