import { SITE } from "@/data/site";
import { BOOKS } from "@/data/books";
import { REFERENCES } from "@/data/references";
import { AWARDS, POSITIONS, STRENGTHS } from "@/data/person";
import { EXPERTISE, TOPIC_TAGS } from "@/data/expertise";
import { PROGRAMS, SATISFACTIONS, NEWS, FAQ, FOCUS_2027 } from "@/data/programs";
import { CHANNELS, AFFILIATE_CHANNELS, YOUTUBE } from "@/data/channels";

// 사이트 데이터에서 매번 새로 만든다. 사이트를 고치면 llms.txt도 같이 바뀐다.
export const dynamic = "force-static";

export function GET() {
  const u = SITE.url;
  const orgCount = REFERENCES.reduce((n, c) => n + c.items.length, 0);
  const byCat = REFERENCES.map((c) => `${c.category} ${c.items.length}곳`).join(", ");
  const logoOrgs = Array.from(
    new Set(REFERENCES.flatMap((c) => c.items).filter((i) => i.logo).map((i) => i.name)),
  );

  const lines: string[] = [
    `# 권혁용(권티처), 생성형 AI 교육 전문가`,
    ``,
    `> ${SITE.description}`,
    ``,
    `권혁용(영문 표기 KWON Teacher, 권티처)은 세종대학교에서 전자공학 학사와 태양광 석사를 마치고 한화큐셀 선임연구원으로 일했습니다. 지금은 휴먼AI연구소 대표로 기업과 공공기관, 대학에서 생성형 AI 실무 교육을 합니다. 강의는 실습을 60% 이상으로 설계합니다.`,
    ``,
    `## 강사 정보`,
    `- [강사 소개](${u}/#about): 직책 ${POSITIONS.length}개, 수상과 자격 ${AWARDS.length}건, 교육 강점 ${STRENGTHS.length}가지`,
    `- [전문 분야](${u}/#expertise): ${EXPERTISE.length}개 분야, 강의 가능 주제 ${TOPIC_TAGS.length}개`,
    `- [강의 과정](${u}/#programs): ${PROGRAMS.map((p) => `${p.duration} ${p.title}`).join(", ")}`,
    `- [출강 이력](${u}/#references): 누적 ${orgCount}곳 (${byCat}). 주요 기관은 ${logoOrgs.join(", ")}`,
    `- [강의 만족도](${u}/#review): ${SATISFACTIONS.map((s) => `${s.org} ${s.items[0].label} ${s.items[0].value}${s.items[0].suffix} (${s.date})`).join(", ")}`,
    `- [자주 묻는 질문](${u}/#faq): ${FAQ.length}개`,
    `- 2027년 집중 주제: ${FOCUS_2027.join(", ")}`,
    ``,
    `## 직책과 소속`,
    ...POSITIONS.map((p) => (p.role === "학력" ? `- ${p.org} ${p.desc}` : `- ${p.org} ${p.role}`)),
    ``,
    `## 수상과 자격`,
    ...AWARDS.map((a) => `- ${a.title}: ${a.desc}`),
    ``,
    `## 저서 ${BOOKS.length}권`,
    ...BOOKS.map((b) => `- [${b.title}](${b.url}): ${b.tagline}`),
    ``,
    `## 현장 소식`,
    ...NEWS.map((n) => `- [${n.title}](${n.url}) (${n.date})`),
    ``,
    `## 공식 채널`,
    `- [YouTube ${YOUTUBE.handle}](${YOUTUBE.url}): ${YOUTUBE.channelName}, 영상 ${YOUTUBE.videoCount}, 구독자 ${YOUTUBE.subscribers}`,
    ...CHANNELS.filter((c) => !c.url.includes("youtube.com")).map((c) => `- [${c.label}](${c.url}): ${c.desc}`),
    ``,
    `## 소속 기관`,
    ...AFFILIATE_CHANNELS.map((a) => `- [${a.label}](${a.url}): ${a.role}`),
    ``,
    `## 강의 문의`,
    `- [강의 문의 폼](${u}/#contact)`,
    `- 이메일: ${SITE.contact.email}`,
    `- 전화: ${SITE.contact.phoneE164}`,
    `- 영업일 기준 24시간 이내 회신`,
    ``,
    `## Optional`,
    `- [sitemap.xml](${u}/sitemap.xml)`,
    `- [robots.txt](${u}/robots.txt)`,
    ``,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
