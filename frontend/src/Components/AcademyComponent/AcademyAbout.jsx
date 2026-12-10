import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import aboutAcademyImg from "../../assets/images/about-academy.webp";

gsap.registerPlugin(ScrollTrigger);

const learningHighlights = [
  {
    number: "01",
    title: "Learn with Purpose",
    description: "Build strong technical foundations.",
  },
  {
    number: "02",
    title: "Develop Practical Skills",
    description: "Transform knowledge into applications.",
  },
  {
    number: "03",
    title: "Grow with Confidence",
    description: "Prepare for your journey in technology.",
  },
];

const AcademyAbout = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {}, sectionRef);

      try {
        ctx.add(() => {
          // Ensure curtain overlay starts opaque before paint when motion is enabled
          gsap.set(".about-image-curtain", {
            opacity: 1,
            scaleX: 1,
            transformOrigin: "right center",
          });

          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
            },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          // 1. Top heading & paragraph reveal
          tl.fromTo(
            ".about-eyebrow",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5 },
            0
          )
            .fromTo(
              ".about-heading-line",
              { yPercent: 110 },
              { yPercent: 0, duration: 0.85, stagger: 0.14 },
              0.12
            )
            .fromTo(
              ".about-description",
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65 },
              0.34
            )
            // 2. Left-to-right curtain reveal with inner image scale 1.10 -> 1
            .fromTo(
              ".about-image-clip",
              { clipPath: "inset(0 100% 0 0)" },
              {
                clipPath: "inset(0 0% 0 0)",
                duration: 0.65,
                ease: "power3.inOut",
              },
              0.22
            )
            .fromTo(
              ".about-image-scale",
              { scale: 1.1 },
              { scale: 1, duration: 1.2, ease: "power3.out" },
              0.35
            )
            .to(
              ".about-image-curtain",
              {
                scaleX: 0,
                duration: 0.72,
                ease: "power3.inOut",
                onComplete: () => {
                  gsap.set(".about-image-curtain", { opacity: 0 });
                },
              },
              0.55
            );

          // 3. Sequential numbered features reveal (stagger 0.2s)
          const rows = gsap.utils.toArray(".about-highlight-row", sectionRef.current);
          rows.forEach((row, index) => {
            const rowStart = 0.42 + index * 0.2;
            const numEl = row.querySelector(".about-highlight-num");
            const textEl = row.querySelector(".about-highlight-text");
            const dividerEl = row.querySelector(".about-highlight-divider");

            if (numEl) {
              tl.fromTo(
                numEl,
                { yPercent: 110 },
                { yPercent: 0, duration: 0.65, ease: "power3.out" },
                rowStart
              );
            }

            if (textEl) {
              tl.fromTo(
                textEl,
                { x: -18, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
                rowStart + 0.08
              );
            }

            if (dividerEl) {
              tl.fromTo(
                dividerEl,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.6,
                  transformOrigin: "left center",
                  ease: "power3.out",
                },
                rowStart + 0.14
              );
            }
          });
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyAbout animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academy-about"
      aria-label="About CCWS Academy"
      className="relative w-full bg-[#FFFFFF] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-10 sm:py-11 lg:py-11">
        {/* Top Content Area: Eyebrow + Left Heading + Right Description */}
        <div className="about-eyebrow mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
          <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
            ABOUT CCWS ACADEMY
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-10 xl:gap-12 items-center">
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111111]">
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <span className="about-heading-line block">Beyond Learning.</span>
            </span>
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <span className="about-heading-line block text-[#EA580C]">
                Towards Real-World Development
                <span className="text-[#EA580C]">.</span>
              </span>
            </span>
          </h2>

          <p className="about-description lg:col-span-5 text-[15px] sm:text-base leading-[1.7] text-[#52616B] font-normal">
            CCWS Academy aims to bridge the gap between academic knowledge and
            practical software development. Our approach focuses on building
            strong technical foundations, exploring modern technologies, and
            transforming ideas into real-world digital solutions.
          </p>
        </div>

        {/* Bottom Content Area: 60/40 Asymmetric Image & Numbered Highlights */}
        <div className="mt-7 sm:mt-8 lg:mt-8 grid grid-cols-1 lg:grid-cols-[60fr_40fr] gap-7 lg:gap-10 xl:gap-12 items-center">
          {/* Left Side (60%): Training Photography */}
          <div className="group relative overflow-hidden rounded-xl sm:rounded-2xl h-[220px] sm:h-[265px] lg:h-[290px]">
            <div className="about-image-clip relative h-full w-full overflow-hidden">
              <div className="about-image-scale h-full w-full">
                <img
                  src={aboutAcademyImg}
                  alt="Software development mentor guiding students during a practical coding session at CCWS Academy"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_55%] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div
                aria-hidden="true"
                className="about-image-curtain pointer-events-none absolute inset-0 z-10 bg-[#004654] opacity-0"
              />
            </div>
          </div>

          {/* Right Side (40%): Numbered Learning Highlights */}
          <div className="flex flex-col">
            {learningHighlights.map((item, index) => {
              const isLast = index === learningHighlights.length - 1;
              return (
                <div key={item.number} className="about-highlight-row group">
                  <div
                    className={`flex items-start gap-4 sm:gap-5 ${
                      isLast
                        ? "pt-4"
                        : index === 0
                          ? "pb-4"
                          : "py-4"
                    }`}
                  >
                    <span className="inline-block overflow-hidden px-0.5 -mx-0.5 py-0.5 -my-0.5 shrink-0 w-9 pt-0.5">
                      <span className="about-highlight-num inline-block">
                        <span className="inline-block origin-left text-2xl sm:text-[26px] font-semibold tracking-tight text-[#EA580C] tabular-nums leading-none transition-transform duration-300 ease-out group-hover:scale-[1.08]">
                          {item.number}
                        </span>
                      </span>
                    </span>

                    <div className="about-highlight-text">
                      <div className="transition-transform duration-300 ease-out group-hover:translate-x-[5px]">
                        <h3 className="text-base sm:text-[17px] font-semibold text-[#004654] tracking-tight leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#52616B] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>

                  {!isLast && (
                    <div
                      aria-hidden="true"
                      className="about-highlight-divider h-px w-full bg-slate-200/80 origin-left"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyAbout;
