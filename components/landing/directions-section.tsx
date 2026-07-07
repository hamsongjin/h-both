import Image from "next/image";
import { siteConfig } from "@/lib/site-config";

const naverMapUrl = `https://map.naver.com/p/search/${encodeURIComponent(siteConfig.lotAddress)}`;

function DirectionsDetails() {
  return (
    <address className="not-italic">
      <p className="type-card-title break-keep leading-[1.5] tracking-[-0.04em] text-[var(--color-text-strong)]">
        {siteConfig.lotAddress}
      </p>
      <p className="type-section-description mt-2 break-keep leading-[1.8] text-[var(--color-text-body)]">
        인천 · 서울 · 경기 전 지역 욕실 인테리어 상담
      </p>
      <p className="type-section-description mt-2 leading-[1.8] text-[var(--color-primary)]">
        전화, 문자, 방문 상담 가능
        <span aria-hidden="true" className="mx-3 text-[var(--color-accent)]">
          ·
        </span>
        <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
      </p>
    </address>
  );
}

function DirectionsTitle({ mobile = false }: { mobile?: boolean }) {
  return (
    <div className={mobile ? "text-center lg:hidden" : "hidden lg:block"}>
      <h2
        className="type-section-title leading-tight tracking-[-0.045em] text-[var(--color-text-strong)]"
        id={mobile ? "directions-title-mobile" : "directions-title"}
      >
        오시는길
      </h2>
      <span className="mx-auto mt-4 block h-1.5 w-14 rounded-full bg-[var(--color-accent)] lg:mx-0" />
    </div>
  );
}

function DirectionsMap() {
  return (
    <a
      aria-label={`${siteConfig.brandName} 위치를 네이버 지도에서 보기`}
      className="group relative block overflow-hidden rounded-[1.125rem] bg-[#e9e4d9] outline-none transition-transform hover:-translate-y-1 focus-visible:outline focus-visible:outline-[0.1875rem] focus-visible:outline-offset-[0.25rem] focus-visible:outline-[var(--color-primary)]"
      data-scroll-reveal
      href={naverMapUrl}
      rel="noopener noreferrer"
      target="_blank"
    >
      <div className="relative aspect-[1.24] w-full">
        <Image
          alt={`${siteConfig.brandName} 약도`}
          className="object-cover"
          fill
          sizes="(min-width: 1024px) 42rem, 90vw"
          src="/map.png"
        />

        <div className="absolute left-[47%] top-[65%] -translate-x-1/2 -translate-y-full text-center">
          <span
            className="relative mx-auto block h-14 w-14 drop-shadow-[0_0.5rem_1rem_rgb(0_0_0_/_0.24)]"
            data-map-pin
          >
            <span className="absolute inset-x-3 top-0 h-9 rounded-full bg-[var(--color-primary)]" />
            <span className="absolute left-1/2 top-6 h-8 w-8 -translate-x-1/2 rotate-45 bg-[var(--color-primary)]" />
            <span className="absolute left-1/2 top-3 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-white" />
          </span>
          <div className="type-card-description mt-2 rounded-full bg-white/95 px-4 py-2 tracking-[-0.03em] text-[var(--color-text-strong)] shadow-[0_0.5rem_1.5rem_rgb(0_0_0_/_0.14)]">
            {siteConfig.lotAddress}
          </div>
        </div>
      </div>
    </a>
  );
}

export function DirectionsSection() {
  return (
    <section
      aria-labelledby="directions-title directions-title-mobile"
      className="perf-section overflow-hidden bg-[#fffaf2] py-16 md:py-24"
      id="directions"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:grid lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-10 lg:px-8">
        <div className="lg:hidden" data-scroll-reveal>
          <DirectionsTitle mobile />
        </div>

        <div className="hidden lg:block" data-scroll-reveal>
          <DirectionsTitle />
          <div className="mt-10">
            <DirectionsDetails />
          </div>
        </div>

        <div className="mt-10 lg:mt-0">
          <DirectionsMap />
        </div>

        <div className="mt-8 lg:hidden" data-scroll-reveal>
          <DirectionsDetails />
        </div>
      </div>
    </section>
  );
}
