import Image from "next/image";
import { PhoneCtaButton } from "@/components/landing/phone-cta-button";

export function CtaBannerSection() {
  return (
    <section
      aria-label="욕실 리모델링 상담 안내"
      className="relative overflow-hidden py-16 md:py-20"
      id="banner"
    >
      <Image
        alt=""
        aria-hidden="true"
        className="soft-image object-cover"
        fill
        sizes="100vw"
        src="/bathroom-banner.jpg"
      />
      <div className="absolute inset-0 bg-[rgb(23_49_40_/_0.7)]" />

      <div
        className="relative mx-auto grid w-full max-w-[73.75rem] gap-8 px-5 text-center text-white sm:px-6 md:grid-cols-[1fr_auto] md:items-center md:text-left lg:px-8"
        data-scroll-reveal
      >
        <div>
          <h2 className="type-hero-title break-keep leading-[1.35] tracking-[-0.055em]">
            <span className="md:hidden">
              욕실 리모델링,
              <br />
              어디서부터 시작할지 고민된다면
            </span>
            <span className="hidden md:inline">
              욕실 리모델링, 어디서부터 시작할지 고민된다면
            </span>
          </h2>
          <p className="type-section-description mt-4 break-keep leading-[1.8] text-white/88">
            <span className="md:hidden">
              전화, 문자, 방문 상담으로 필요한
              <br />
              시공 범위와 진행 방향을 안내드립니다.
            </span>
            <span className="hidden md:inline">
              전화, 문자, 방문 상담으로 필요한 시공 범위와 진행 방향을 안내드립니다.
            </span>
          </p>
        </div>

        <PhoneCtaButton
          className="!rounded-full !border !border-white/80 !bg-white px-9 !text-[#173128] hover:!bg-white/90 active:!bg-white/90 [&_span]:!text-[#173128] [&_svg]:!text-[#173128]"
          label="상담 문의"
          variant="hero"
        />
      </div>
    </section>
  );
}
