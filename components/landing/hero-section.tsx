import Image from "next/image";
import { PhoneCtaButton } from "@/components/landing/phone-cta-button";
import { siteConfig } from "@/lib/site-config";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-white"
    >
      <div className="w-full">
        <div className="relative min-h-[31rem] overflow-hidden md:min-h-[39rem]">
          <Image
            alt="밝고 깔끔하게 리모델링된 욕실 인테리어"
            className="soft-image object-cover"
            fill
            priority
            sizes="100vw"
            src="/bathroom-banner.jpg"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgb(39_35_31_/_0.42)_0%,_rgb(39_35_31_/_0.18)_42%,_rgb(247_245_239_/_0.06)_100%)]" />
          <div className="absolute inset-0 flex items-center justify-center px-5 text-center">
            <div
              className="flex h-[65%] w-[90%] items-center justify-center bg-black/50 px-5 md:w-[80%]"
              data-hero-shell
            >
            <div className="max-w-[42rem] text-white drop-shadow-[0_0.5rem_1.25rem_rgb(0_0_0_/_0.18)]">
              <p
                className="md:text-[1.75rem] text-[0.75rem] font-semibold tracking-[0.22em] uppercase text-white/86"
                data-hero-reveal
              >
                {siteConfig.hero.eyebrow}
              </p>
              <h1
                className="type-hero-title mx-auto mt-5 max-w-[19rem] break-all leading-[1.18] tracking-[-0.04em] md:max-w-none md:break-normal"
                data-hero-reveal
                id="hero-title"
              >
                <span className="md:hidden">
                  매일의 욕실을
                  <br />
                  더 밝고 편안하게
                </span>
                <span className="hidden md:inline">{siteConfig.hero.title}</span>
              </h1>
              <p
                className="type-hero-description mx-auto mt-3 max-w-[19rem] break-all leading-[1.8] text-white/88 md:max-w-[34rem] md:break-normal"
                data-hero-reveal
              >
                <span className="md:hidden">
                  인천 · 서울 · 경기
                  <br />
                  욕실 상담을 전화로 안내드립니다.
                </span>
                <span className="hidden md:inline">{siteConfig.hero.description}</span>
              </p>
              <div
                className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
                data-hero-reveal
              >
                <PhoneCtaButton variant="hero" />
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
