import SectionTitle from "@/components/ui/SectionTitle";
import { REFERENCES } from "@/data/references";
import { SATISFACTIONS } from "@/data/programs";
import { YOUTUBE } from "@/data/channels";

export default function Review2026() {
  const orgs = REFERENCES.reduce((sum, c) => sum + c.items.length, 0);
  const stats = [
    { value: String(orgs), suffix: "곳", label: "누적 출강 기관" },
    { value: "7", suffix: "권", label: "출간 저서" },
    { value: YOUTUBE.videoCount.replace("+", ""), suffix: "+", label: "유튜브 영상" },
    { value: SATISFACTIONS[0].items[0].value, suffix: "/5", label: "강의 만족도 (19개 교과목 평균)" },
  ];
  return (
    <section id="review" className="py-20 md:py-32 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8">
        <SectionTitle
          eyebrow="2026 Year in Review"
          title="숫자로 보는 권티처의 2026"
          subtitle="현장에서 쌓은 기록을 그대로 담았습니다."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-6 md:mb-8">
          {stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-border bg-surface p-6 md:p-8">
              <div className="text-4xl md:text-6xl font-extrabold text-text-primary">
                {s.value}
                <span className="text-primary text-2xl md:text-3xl ml-1">{s.suffix}</span>
              </div>
              <div className="mt-2 text-sm text-text-secondary">{s.label}</div>
            </div>
          ))}
        </div>

        {SATISFACTIONS.map((S) => (
        <div key={S.org} className="mb-5 last:mb-0 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-surface to-surface p-7 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-8">
            <div>
              <div className="text-xs font-mono text-primary tracking-[0.2em] uppercase mb-2">
                Satisfaction
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-text-primary">
                {S.org} · {S.course}
              </h3>
            </div>
            <div className="text-xs md:text-sm text-text-muted">
              {S.date} · {S.note}
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {S.items.map((it) => (
              <div key={it.label} className="rounded-2xl bg-black/40 border border-border p-6">
                <div className="text-4xl md:text-5xl font-extrabold text-primary">
                  {it.value}
                  <span className="text-xl md:text-2xl text-text-secondary ml-1">{it.suffix}</span>
                </div>
                <div className="mt-2 text-sm text-text-secondary">{it.label}</div>
              </div>
            ))}
          </div>
        </div>
        ))}
      </div>
    </section>
  );
}
