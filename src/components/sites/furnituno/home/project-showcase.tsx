"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProjectItem } from "@/types/furnituno";

gsap.registerPlugin(ScrollTrigger);

type ProjectShowcaseProps = {
  projects: ProjectItem[];
};

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const header = section.querySelector<HTMLElement>("[data-project-header]");
      const eyebrow = section.querySelector<HTMLElement>("[data-project-eyebrow]");
      const heading = section.querySelector<HTMLElement>("[data-project-heading]");
      const viewAll = section.querySelector<HTMLElement>("[data-project-view-all]");
      const grid = section.querySelector<HTMLElement>("[data-project-grid]");
      const cards = gsap.utils.toArray<HTMLElement>("[data-project-card]", section);
      const images = gsap.utils.toArray<HTMLElement>("[data-project-image]", section);

      if (header && eyebrow && heading && viewAll) {
        const headerTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: header,
            start: "top 86%",
            once: true,
          },
        });

        headerTimeline
          .fromTo(
            eyebrow,
            { autoAlpha: 0, y: 14 },
            { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
          )
          .fromTo(
            heading,
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.72, ease: "power3.out" },
            "-=0.22",
          )
          .fromTo(
            viewAll,
            { autoAlpha: 0, y: 12, scale: 0.97 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.58,
              ease: "power3.out",
            },
            "-=0.36",
          );
      }

      if (grid && cards.length) {
        gsap.fromTo(
          cards,
          { autoAlpha: 0, y: 34 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.82,
            stagger: 0.13,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 84%",
              once: true,
            },
          },
        );
      }

      if (grid && images.length) {
        gsap.fromTo(
          images,
          { scale: 1.075 },
          {
            scale: 1,
            duration: 1.15,
            stagger: 0.13,
            ease: "power3.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 84%",
              once: true,
            },
          },
        );
      }
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bp-container py-12 md:py-20"
      aria-labelledby="home-projects-heading"
    >
      <div
        data-project-header
        className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
      >
        <div>
          <p
            data-project-eyebrow
            className="mb-1 text-[13px] text-[#6f6962]"
          >
            recent works
          </p>
          <h2
            id="home-projects-heading"
            data-project-heading
            className="font-display text-[30px] font-normal tracking-[-0.02em] text-[#151311] md:text-[36px]"
          >
            Our Projects
          </h2>
        </div>

        <Link
          ref={undefined}
          data-project-view-all
          href="/our-projects"
          className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full bg-[#151311] px-5 text-[14px] text-white transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-[#2e2824] active:translate-y-0 sm:self-auto"
        >
          <span>View all</span>
          <span aria-hidden="true" className="text-base leading-none">↗</span>
        </Link>
      </div>

      <div
        data-project-grid
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href="/our-projects"
            data-project-card
            aria-label={`${project.title}, ${project.location}`}
            className="group block min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a58b64] focus-visible:ring-offset-4"
          >
            <div className="aspect-[4/3] overflow-hidden rounded-[18px] bg-[#f4f2ef]">
              <img
                data-project-image
                src={project.image}
                alt={project.title}
                loading={index < 3 ? "eager" : "lazy"}
                decoding="async"
                className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.045] motion-reduce:transform-none"
              />
            </div>

            <div className="mt-3 flex items-baseline justify-between gap-2">
              <h3 className="min-w-0 font-display text-[19px] font-normal text-[#151311] transition-colors duration-300 group-hover:text-[#781e24]">
                {project.title}
              </h3>
              <span className="shrink-0 text-right text-[13px] text-[#6f6962]">
                {project.location}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
