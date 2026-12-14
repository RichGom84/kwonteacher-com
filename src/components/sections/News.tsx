import SectionTitle from "@/components/ui/SectionTitle";
import { NEWS } from "@/data/programs";

export default function News() {
  return (
    <section id="news" className="py-20 md:py-32 border-t border-border">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <SectionTitle
            eyebrow="News & Field Notes"
            title="현장 소식"
            subtitle="최근 강의 현장과 소식을 블로그에 기록하고 있습니다."
          />
          <a
            href="https://richgom486.tistory.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="mb-12 md:mb-16 inline-flex items-center gap-2 text-sm font-semibold text-text-secondary hover:text-primary transition-colors whitespace-nowrap"
          >
            블로그 전체 보기
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10" /></svg>
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {NEWS.map((n) => (
            <a
              key={n.url}
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-surface overflow-hidden hover:border-primary transition-all"
            >
              <div className="relative aspect-video overflow-hidden bg-surface-elevated">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={n.photo}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 inline-flex px-2.5 py-1 rounded-full bg-black/70 backdrop-blur text-primary text-[11px] font-semibold border border-primary/30">
                  {n.tag}
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <div className="text-xs font-mono text-text-muted mb-2">{n.date}</div>
                <h3 className="text-base md:text-lg font-bold text-text-primary leading-snug group-hover:text-primary transition-colors">
                  {n.title}
                </h3>
                <p className="mt-3 text-sm text-text-secondary leading-relaxed line-clamp-3">{n.desc}</p>
                <span className="mt-auto pt-5 text-xs font-semibold text-text-muted group-hover:text-primary transition-colors">
                  자세히 보기 →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
