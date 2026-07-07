import Image from "next/image";
import { SectionHeading } from "@/components/landing/section-heading";

const businessCards = [
  {
    title: "욕실 리모델링",
    label: "주거 욕실 시공",
    position: "object-left",
  },
  {
    title: "부분 시공 상담",
    label: "필요 범위 정리",
    position: "object-center",
  },
  {
    title: "생활 맞춤 제안",
    label: "생활 맞춤 상담",
    position: "object-right",
  },
] as const;

export function CompanyIntroductionSection() {
  return (
    <section
      aria-labelledby="company-introduction-title"
      className="perf-section bg-white py-16 md:py-24"
      id="company"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <div className="grid min-w-0 gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-end">
          <SectionHeading
            description="필요 범위와 마감을 안내합니다."
            eyebrow="회사 소개"
            title="더 편안한 욕실 생활"
            titleId="company-introduction-title"
          />

          <div className="min-w-0 md:pb-3">
            <div className="ml-auto flex max-w-full items-center justify-between gap-4 text-[0.75rem] font-semibold tracking-[0.08em] text-[var(--color-primary)] md:max-w-[18rem]">
              <span>상담 분야</span>
              <span className="h-px flex-1 bg-[var(--color-primary)]" />
              <span>3</span>
            </div>
            <p className="mt-5 break-all text-[1rem] md:break-normal leading-[1.8] text-[var(--color-text-body)] md:text-[1.125rem]">
              밝기와 수납을 중심으로 상담합니다.
            </p>
          </div>
        </div>

        <div className="relative mt-10 pb-10 md:mt-12 md:pb-14">
          <div className="absolute inset-x-0 bottom-0 top-[42%] bg-[var(--color-primary)]" />
          <div className="relative grid gap-5 md:grid-cols-3 md:gap-7">
            {businessCards.map((card) => (
              <article className="text-center" key={card.title}>
                <div className="relative mx-auto aspect-[1.24] w-full max-w-[19rem] overflow-hidden bg-[var(--color-surface-soft)] shadow-[0_1.25rem_2.5rem_rgb(0_0_0_/_0.08)]">
                  <Image
                    alt={card.title}
                    className={`soft-image object-cover ${card.position}`}
                    fill
                    sizes="(min-width: 768px) 19rem, 90vw"
                    src="/bathroom-banner.jpg"
                  />
                </div>
                <div className="mt-5 text-white">
                  <h3 className="text-[1rem] font-bold md:text-[1.125rem]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[0.875rem] font-medium text-white/78">
                    {card.label}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
