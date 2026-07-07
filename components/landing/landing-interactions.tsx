"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function LandingInteractions() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      return undefined;
    }

    const cleanups: Array<() => void> = [];

    const context = gsap.context(() => {
      const header = document.querySelector<HTMLElement>("[data-site-header]");
      let isHeaderHidden = false;

      if (header) {
        ScrollTrigger.create({
          start: 80,
          end: "max",
          onUpdate: (self) => {
            const shouldHide = self.direction === 1 && self.scroll() > 120;

            if (shouldHide === isHeaderHidden) {
              return;
            }

            isHeaderHidden = shouldHide;
            gsap.to(header, {
              yPercent: shouldHide ? -110 : 0,
              duration: 0.32,
              ease: "power2.out",
              overwrite: true,
            });
          },
        });
      }

      gsap.from("[data-hero-shell]", {
        autoAlpha: 0,
        scale: 0.96,
        duration: 0.7,
        ease: "power3.out",
      });

      gsap.from("[data-hero-reveal]", {
        autoAlpha: 0,
        y: 28,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>("[data-scroll-reveal]").forEach((element) => {
        gsap.from(element, {
          autoAlpha: 0,
          y: 48,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger-group]").forEach((group) => {
        const items = group.querySelectorAll("[data-stagger-item]");

        gsap.from(items, {
          autoAlpha: 0,
          y: 36,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.11,
          scrollTrigger: {
            trigger: group,
            start: "top 82%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-gallery-card]").forEach((card) => {
        const image = card.querySelector("img");

        const handleEnter = () => {
          gsap.to(card, {
            y: -8,
            boxShadow: "0 1.75rem 3.5rem rgb(0 0 0 / 0.22)",
            duration: 0.28,
            ease: "power2.out",
          });
          if (image) {
            gsap.to(image, {
              scale: 1.06,
              duration: 0.45,
              ease: "power2.out",
            });
          }
        };

        const handleLeave = () => {
          gsap.to(card, {
            y: 0,
            boxShadow: "0 1.25rem 2.5rem rgb(0 0 0 / 0.12)",
            duration: 0.28,
            ease: "power2.out",
          });
          if (image) {
            gsap.to(image, {
              scale: 1,
              duration: 0.45,
              ease: "power2.out",
            });
          }
        };

        card.addEventListener("pointerenter", handleEnter);
        card.addEventListener("pointerleave", handleLeave);
        cleanups.push(() => {
          card.removeEventListener("pointerenter", handleEnter);
          card.removeEventListener("pointerleave", handleLeave);
        });
      });

      gsap.to("[data-map-pin]", {
        y: -8,
        duration: 0.95,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
      context.revert();
    };
  }, []);

  return null;
}
