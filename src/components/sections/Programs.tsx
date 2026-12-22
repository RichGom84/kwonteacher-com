import SectionTitle from "@/components/ui/SectionTitle";
import { PROGRAMS } from "@/data/programs";

export default function Programs() {
  return (
    <section id="programs" className="py-20 md:py-32 border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionTitle
          eyebrow="Programs"
          title="필요한 만큼 고르는 강의 과정"
          subtitle="2시간 특강부터 다회차 맞춤 과정까지. 기관의 일정과 인원, 업무에 맞춰 내용을 다시 설계합니다."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {PROGRAMS.map((p) => (
            <div
              key={p.no}
              className="group flex flex-col rounded-2xl bg-surface border border-border overflow-hidden hover:border-primary/60 hover:bg-surface-elevated transition-all"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.photo}
                  alt={`${p.title} 강의 현장`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center px-3 py-1 rounded-full bg-primary text-black text-xs font-bold">
                  {p.duration}
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6 md:p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-primary">{p.no}</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-text-primary leading-snug">
                {p.title}
              </h3>
              <p className="mt-2 text-xs md:text-sm text-text-muted">{p.target}</p>
              <ul className="mt-5 space-y-2 flex-1">
                {p.topics.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-text-secondary leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-6 inline-flex items-center justify-center gap-2 h-10 rounded-full border border-border-strong text-sm font-semibold text-text-primary group-hover:border-primary group-hover:text-primary transition-colors"
              >
                이 과정 문의하기
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" /></svg>
              </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
