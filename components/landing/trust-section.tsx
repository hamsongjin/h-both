import { SectionHeading } from "@/components/landing/section-heading";
import { siteConfig } from "@/lib/site-config";

const trustItems = [
  {
    title: "욕실에 집중",
    description: "거실·주방까지 넓히기보다 주거 욕실 인테리어에 집중해 상담합니다.",
  },
  {
    title: "지역 기반 안내",
    description: "인천을 중심으로 서울·경기 현장 상황에 맞춰 가능한 범위를 설명합니다.",
  },
  {
    title: "상태 확인 우선",
    description: "정해진 가격표보다 현재 욕실 상태와 필요한 범위를 먼저 확인합니다.",
  },
] as const;

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-title"
      className="perf-section bg-white py-16 md:py-24"
      id="trust"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
          <SectionHeading
            description={`${siteConfig.brandName}는 상담 단계에서 필요한 내용만 차분하게 정리합니다.`}
            eyebrow="상담 기준"
            title="담백하지만 분명한 기준"
            titleId="trust-title"
          />

          <div className="grid gap-4 md:grid-cols-3">
            {trustItems.map((item) => (
              <article
                className="border-l border-[var(--color-primary)] bg-[var(--color-bg)] px-6 py-7"
                key={item.title}
              >
                <h3 className="text-[1.125rem] font-bold text-[var(--color-text-strong)]">
                  {item.title}
                </h3>
                <p className="mt-4 text-[1rem] leading-[1.75] text-[var(--color-text-body)] md:text-[1.125rem]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
