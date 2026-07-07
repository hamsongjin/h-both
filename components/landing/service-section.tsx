import type { SVGProps } from "react";

type ServiceIcon = "check" | "tile" | "ceiling" | "fixture";

const servicePoints = [
  {
    icon: "check",
    title: "철거·방수",
    description: "기초 공정부터 누수 걱정 없이 꼼꼼하게 진행합니다.",
  },
  {
    icon: "tile",
    title: "타일 시공",
    description: "면 정리와 줄눈까지 반듯한 마감 품질을 만듭니다.",
  },
  {
    icon: "ceiling",
    title: "돔천장",
    description: "공간에 맞춘 천장 마감으로 깔끔한 욕실 분위기를 완성합니다.",
  },
  {
    icon: "fixture",
    title: "도기 설치",
    description: "세면대·양변기·수전까지 작은 디테일도 직접 챙깁니다.",
  },
] satisfies Array<{
  icon: ServiceIcon;
  title: string;
  description: string;
}>;

function ServicePointIcon({
  icon,
  ...props
}: SVGProps<SVGSVGElement> & { icon: ServiceIcon }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {icon === "check" ? (
        <>
          <circle cx="32" cy="32" r="21" stroke="currentColor" strokeWidth="4" />
          <path
            d="m21 32 7 7 16-18"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="4"
          />
        </>
      ) : null}
      {icon === "tile" ? (
        <>
          <path d="M32 7 57 32 32 57 7 32 32 7Z" stroke="currentColor" strokeWidth="4" />
          <path d="M32 7v50M7 32h50" stroke="currentColor" strokeWidth="3" />
        </>
      ) : null}
      {icon === "ceiling" ? (
        <>
          <path
            d="M13 36c0-13 8.4-22 19-22s19 9 19 22"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
          />
          <path d="M13 36h38" stroke="currentColor" strokeLinecap="round" strokeWidth="4" />
        </>
      ) : null}
      {icon === "fixture" ? (
        <>
          <rect
            height="38"
            rx="13"
            stroke="currentColor"
            strokeWidth="4"
            width="28"
            x="19"
            y="13"
          />
          <path
            d="m35 25 14-14"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="4"
          />
        </>
      ) : null}
    </svg>
  );
}

export function ServiceSection() {
  return (
    <section
      aria-labelledby="service-title"
      className="perf-section bg-[#f7f3eb] py-16 md:py-24"
      id="service"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <div className="text-center" data-scroll-reveal>
          <h2
            className="type-section-title leading-tight tracking-[-0.045em] text-[var(--color-text-strong)]"
            id="service-title"
          >
            시공 범위
          </h2>
          <span className="mx-auto mt-4 block h-1.5 w-14 rounded-full bg-[var(--color-accent)]" />
          <p className="type-section-description mx-auto mt-6 max-w-[48rem] break-keep leading-[1.8] text-[var(--color-text-body)]">
            철거·방수부터 타일 시공, 돔천장 및 도기 설치까지 모든 공정을 직접 시공합니다.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-0 md:gap-y-0" data-stagger-group>
          {servicePoints.map((point, index) => (
            <article
              className="relative px-2 text-center md:px-7"
              data-stagger-item
              key={point.title}
            >
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-3 hidden h-[11.25rem] w-px bg-[var(--color-border)] md:block"
                />
              ) : null}
              <ServicePointIcon
                className="mx-auto h-14 w-14 text-[var(--color-text-strong)] md:h-16 md:w-16"
                icon={point.icon}
              />
              <h3 className="type-card-title mt-5 tracking-[-0.03em] text-[var(--color-text-strong)] md:mt-6">
                {point.title}
              </h3>
              <p className="type-card-description mx-auto mt-3 max-w-[11rem] break-keep leading-[1.65] text-[var(--color-text-body)] md:mt-4 md:max-w-[13rem]">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
