import Image from "next/image";
import Link from "next/link";
import { PhoneCtaButton } from "@/components/landing/phone-cta-button";
import { siteConfig } from "@/lib/site-config";

export function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-40 bg-[var(--color-primary)] shadow-[0_0.5rem_2rem_rgb(34_72_66_/_0.14)]"
      data-site-header
    >
      <div className="mx-auto flex min-h-[4.25rem] w-full max-w-[73.75rem] items-stretch">
        <Link
          aria-label={`${siteConfig.brandName} 홈`}
          className="flex w-[11.5rem] items-center justify-center bg-white px-5 focus-visible:outline focus-visible:outline-[0.1875rem] focus-visible:outline-offset-[-0.1875rem] focus-visible:outline-[var(--color-primary-soft)] md:w-[16rem]"
          href="/"
        >
          <Image
            alt={siteConfig.brandName}
            className="h-auto w-[7.25rem] md:w-[8.5rem]"
            height={120}
            priority
            src="/logo-v2.png"
            width={360}
          />
        </Link>

        <div className="flex flex-1 items-center justify-between gap-6 px-5 md:px-8">
          <nav aria-label="주요 섹션" className="hidden items-center gap-8 lg:flex">
            {siteConfig.navItems.map((item) => (
              <Link
                className="text-[0.875rem] font-semibold text-white/86 transition-colors hover:text-white focus-visible:outline focus-visible:outline-[0.1875rem] focus-visible:outline-offset-[0.25rem] focus-visible:outline-white/50"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 md:flex">
            <a
              className="text-[1rem] font-semibold tracking-[-0.02em] text-white/88 transition-colors hover:text-white"
              href={siteConfig.phoneHref}
            >
              {siteConfig.phoneDisplay}
            </a>
            <PhoneCtaButton
              label="전화상담"
              variant="header"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
