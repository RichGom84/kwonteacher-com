import SectionTitle from "@/components/ui/SectionTitle";
import { FAQ } from "@/data/programs";

export default function Faq() {
  return (
    <section id="faq" className="py-20 md:py-32 border-t border-border bg-surface/40">
      <div className="mx-auto max-w-[1280px] px-6 md:px-8 grid lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
        <SectionTitle
          eyebrow="FAQ"
          title="자주 묻는 질문"
          subtitle="교육 담당자분들이 가장 많이 물어보시는 내용을 모았습니다. 더 궁금한 점은 아래 문의 폼으로 남겨주세요."
        />
        <div className="space-y-3">
          {FAQ.map((f, i) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-border bg-surface open:border-primary/50 transition-colors"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-3 text-base md:text-lg font-bold text-text-primary">
                  <span className="text-primary font-mono text-sm">Q{i + 1}</span>
                  {f.q}
                </span>
                <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border text-primary group-open:rotate-45 transition-transform text-xl leading-none">
                  +
                </span>
              </summary>
              <p className="px-5 md:px-6 pb-6 -mt-1 text-sm md:text-base text-text-secondary leading-relaxed">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
