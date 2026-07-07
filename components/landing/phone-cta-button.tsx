import Link from "next/link";
import { PhoneIcon } from "@/components/icons/phone-icon";
import { siteConfig } from "@/lib/site-config";

type PhoneCtaVariant = "header" | "hero" | "sticky";

type PhoneCtaButtonProps = {
  variant: PhoneCtaVariant;
  label?: string;
  className?: string;
};

const variantClasses: Record<PhoneCtaVariant, string> = {
  header:
    "min-h-11 border border-white/24 bg-white/10 px-5 text-[0.875rem] text-white shadow-none hover:bg-white/18",
  hero:
    "min-h-14 bg-[var(--color-primary)] px-8 text-[1rem] text-white shadow-[0_1rem_2rem_rgb(47_104_96_/_0.22)] md:text-[1.125rem]",
  sticky:
    "min-h-14 w-full bg-[var(--color-primary)] px-6 text-[1rem] text-white shadow-[var(--shadow-sticky)]",
};

export function PhoneCtaButton({
  variant,
  label = siteConfig.hero.ctaLabel,
  className = "",
}: PhoneCtaButtonProps) {
  const classes = [
    "type-button inline-flex items-center justify-center gap-2 rounded-none leading-none transition-colors duration-200 ease-out hover:bg-[var(--color-primary-dark)] focus-visible:outline focus-visible:outline-[0.1875rem] focus-visible:outline-offset-[0.1875rem] focus-visible:outline-[var(--color-primary-soft)] active:bg-[var(--color-primary-dark)]",
    variantClasses[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link
      aria-label="욕실 인테리어 전화상담 하기"
      className={classes}
      href={siteConfig.phoneHref}
    >
      <PhoneIcon className="h-5 w-5 shrink-0" />
      <span>{label}</span>
    </Link>
  );
}
