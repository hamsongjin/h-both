import Image from "next/image";

const galleryItems = [
  {
    title: "밝은 타일 욕실",
    description: "차분하고 밝은 욕실 분위기",
    image: "/gallery01.jpg",
  },
  {
    title: "세면 공간 리모델링",
    description: "실용성을 높인 세면 공간",
    image: "/gallery02.jpg",
  },
  {
    title: "수납형 욕실",
    description: "깔끔한 동선을 고려한 수납",
    image: "/gallery03.jpg",
  },
  {
    title: "샤워 공간 마감",
    description: "마감 디테일까지 정돈된 공간",
    image: "/gallery04.jpg",
  },
] as const;

export function BeforeAfterSection() {
  return (
    <section
      aria-labelledby="before-after-title"
      className="perf-section bg-[#173128] py-16 md:py-24"
      id="before-after"
    >
      <div className="mx-auto w-full max-w-[73.75rem] px-5 sm:px-6 lg:px-8">
        <div className="text-center text-white" data-scroll-reveal>
          <h2
            className="type-section-title leading-tight tracking-[-0.045em]"
            id="before-after-title"
          >
            갤러리
          </h2>
          <span className="mx-auto mt-4 block h-1.5 w-14 rounded-full bg-[var(--color-accent)]" />
          <p className="type-section-description mt-6 leading-[1.8] text-white/76">
            실제 욕실 시공 사례를 한눈에 확인하세요.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-7" data-stagger-group>
          {galleryItems.map((item) => (
            <article
              className="overflow-hidden rounded-[0.5rem] bg-white shadow-[0_1.25rem_2.5rem_rgb(0_0_0_/_0.12)]"
              data-gallery-card
              data-stagger-item
              key={item.title}
            >
              <div className="relative aspect-[1.18] overflow-hidden sm:aspect-[1.08]">
                <Image
                  alt={item.title}
                  className="soft-image object-cover transition-transform duration-500 hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 17rem, (min-width: 640px) 45vw, 45vw"
                  src={item.image}
                />
              </div>
              <div className="px-4 pb-5 pt-4 md:px-6 md:pb-7 md:pt-6">
                <h3 className="type-card-title tracking-[-0.03em] text-[var(--color-text-strong)]">
                  {item.title}
                </h3>
                <p className="type-card-description mt-2 text-[var(--color-text-muted)]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
