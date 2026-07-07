export type NavItem = {
  label: string;
  href: string;
};

export type TrustChip = {
  label: string;
};

export const siteConfig = {
  brandName: "에이치바스",
  brandLabel: "욕실 인테리어 전문업체",
  phoneDisplay: "010-7648-6704",
  phoneHref: "tel:01076486704",
  address: "인천 서구 건지로311번길 7-1",
  lotAddress: "인천 서구 석남동 563-39",
  consultationMode: "전화, 문자, 방문 상담 가능",
  serviceArea: "인천 · 서울 · 경기 전 지역",
  navItems: [
    { label: "홈", href: "/" },
    { label: "시공 범위", href: "#service" },
    { label: "갤러리", href: "#before-after" },
    { label: "오시는길", href: "#directions" },
  ] satisfies NavItem[],
  hero: {
    eyebrow: "욕실 인테리어",
    title: "매일의 욕실을 더 밝고 편안하게",
    description:
      "인천 · 서울 · 경기 욕실 상담을 전화로 안내드립니다.",
    ctaLabel: "전화상담 하기",
    visualLabel: "밝고 깔끔하게 리모델링된 주거 욕실 인테리어",
  },
  trustChips: [
    { label: "욕실 전문" },
    { label: "주거 공간 중심" },
    { label: "인천·서울·경기" },
    { label: "전화 상담" },
  ] satisfies TrustChip[],
} as const;
