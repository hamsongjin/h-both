import { SectionHeading } from "@/components/landing/section-heading";

const faqItems = [
  {
    question: "욕실 부분 시공도 가능한가요?",
    answer:
      "전체 리모델링뿐 아니라 필요한 범위만 정리하는 상담도 가능합니다. 현재 상태를 먼저 전화로 알려주세요.",
  },
  {
    question: "시공 가능 지역은 어디인가요?",
    answer: "인천을 중심으로 서울, 경기 지역까지 상담 가능합니다.",
  },
  {
    question: "견적은 어떻게 진행하나요?",
    answer:
      "전화 상담으로 욕실 상태, 원하는 분위기, 필요한 범위를 먼저 확인한 뒤 진행 방향을 안내드립니다.",
  },
  {
    question: "상담은 어떤 채널로 하나요?",
    answer: "현재 상담은 전화로만 진행합니다. 빠른 확인이 필요한 내용을 중심으로 안내드립니다.",
  },
] as const;

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-title"
      className="perf-section bg-white py-16 md:py-24"
      id="faq"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          description="상담 전 자주 묻는 내용을 먼저 정리했습니다."
          eyebrow="자주 묻는 질문"
          title="자주 묻는 질문"
          titleId="faq-title"
        />

        <div className="mx-auto mt-10 grid w-full max-w-[50rem] gap-3">
          {faqItems.map((item) => (
            <details
              className="group border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-4 open:bg-white"
              key={item.question}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span className="text-left text-[1rem] font-bold leading-[1.5] tracking-[-0.02em] text-[var(--color-text-strong)] md:text-[1.125rem]">
                  {item.question}
                </span>
                <span className="text-[1.25rem] leading-none text-[var(--color-primary)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>

              <p className="mt-4 border-t border-[var(--color-border)] pt-4 text-[1rem] leading-[1.75] text-[var(--color-text-body)] md:text-[1.125rem]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
