import { PhoneCtaButton } from "@/components/landing/phone-cta-button";

export function MobileStickyCallButton() {
  return (
    <div className="mobile-sticky-call fixed inset-x-0 bottom-0 z-50 border-t border-white/50 bg-white/92 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-0.75rem_2rem_rgb(15_23_42_/_0.08)] backdrop-blur-md md:hidden">
      <PhoneCtaButton variant="sticky" />
    </div>
  );
}
