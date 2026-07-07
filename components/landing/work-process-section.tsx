import { SectionHeading } from "@/components/landing/section-heading";

const processSteps = [
  {
    step: "01",
    title: "전화상담 접수",
    description: "원하는 공사 범위와 현재 불편한 점을 간단히 확인합니다.",
  },
  {
    step: "02",
    title: "방향 정리",
    description: "필요한 시공과 보류해도 되는 항목을 구분해 현실적인 방향을 잡습니다.",
  },
  {
    step: "03",
    title: "시공 안내",
    description: "현장 조건과 일정에 맞춰 가능한 진행 방식과 마감 기준을 안내합니다.",
  },
] as const;

export function WorkProcessSection() {
  return (
    <section
      aria-labelledby="work-process-title"
      className="perf-section bg-[var(--color-bg)] py-16 md:py-24"
      id="work-process"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          description="전화 한 통으로 시작해 필요한 범위만 차분하게 좁혀갑니다."
          eyebrow="진행 방식"
          title="상담부터 마감까지 간결하게"
          titleId="work-process-title"
        />

        <div className="mx-auto mt-10 grid max-w-[56rem] gap-4 md:grid-cols-3 md:gap-6">
          {processSteps.map((step) => (
            <article
              className="bg-white p-7 text-center shadow-[0_1rem_2.5rem_rgb(55_68_62_/_0.06)]"
              key={step.step}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[1.125rem] font-bold text-[var(--color-primary)]">
                {step.step}
              </div>
              <h3 className="mt-6 text-[1.125rem] font-bold tracking-[-0.025em] text-[var(--color-text-strong)]">
                {step.title}
              </h3>
              <p className="mt-4 text-[1rem] leading-[1.75] text-[var(--color-text-body)] md:text-[1.125rem]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
