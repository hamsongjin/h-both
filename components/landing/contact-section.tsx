import { PhoneIcon } from "@/components/icons/phone-icon";
import { PhoneCtaButton } from "@/components/landing/phone-cta-button";
import { SectionHeading } from "@/components/landing/section-heading";
import { siteConfig } from "@/lib/site-config";

const contactDetails = [
  { label: "업체명", value: siteConfig.brandName },
  { label: "전화번호", value: siteConfig.phoneDisplay, href: siteConfig.phoneHref },
  { label: "주소", value: siteConfig.address },
  { label: "시공 지역", value: siteConfig.serviceArea },
] as const;

export function ContactSection() {
  return (
    <section
      aria-labelledby="contact-title"
      className="perf-section bg-[var(--color-primary)] py-16 md:py-20"
      id="contact"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <div className="grid gap-8 text-white lg:grid-cols-[1fr_auto] lg:items-center">
          <SectionHeading
            description="욕실 상태와 원하는 범위를 전화로 알려주시면 필요한 방향을 간단히 안내드립니다."
            eyebrow="고객센터"
            title="전화로 상담을 시작하세요"
            titleId="contact-title"
            tone="inverse"
          />
          <PhoneCtaButton
            className="border border-white/30 bg-transparent px-10 hover:bg-white/12"
            label="전화상담 하기"
            variant="hero"
          />
        </div>

        <div className="mt-10 bg-white p-6 md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
            <div>
              <p className="text-[0.875rem] font-bold tracking-[0.08em] text-[var(--color-text-strong)]">
                상담 안내
              </p>
              <p className="mt-4 max-w-[34rem] text-[0.875rem] leading-[1.75] text-[var(--color-text-body)]">
                과장된 이미지보다 실제 생활에 맞는 욕실 상담을 지향합니다. 상담은 전화로만 진행하며, 현재 상태를 확인한 뒤 필요한 범위를 안내합니다.
              </p>
              <div className="mt-7 inline-flex items-center gap-3 text-[var(--color-primary)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-primary-soft)]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <a
                  className="text-[1rem] font-bold tracking-[-0.02em] md:text-[1.125rem]"
                  href={siteConfig.phoneHref}
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <dl className="grid gap-4 sm:grid-cols-2">
              {contactDetails.map((item) => (
                <div className="border-b border-[var(--color-border)] pb-4" key={item.label}>
                  <dt className="text-[0.75rem] font-bold tracking-[0.12em] text-[var(--color-text-muted)] uppercase">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[0.875rem] leading-[1.65] text-[var(--color-text-strong)]">
                    {"href" in item ? (
                      <a className="hover:text-[var(--color-primary)]" href={item.href}>
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

