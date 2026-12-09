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
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".about-eyebrow", {
          y: 14,
          opacity: 0,
          duration: 0.45,
        })
          .from(
            ".about-heading-line",
            {
              yPercent: 108,
              duration: 0.8,
              stagger: 0.12,
            },
            "-=0.2"
          )
          .from(
            ".about-description",
            {
              y: 16,
              opacity: 0,
              duration: 0.55,
            },
            "-=0.45"
          )
          .from(
            ".about-image-reveal",
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 1.0,
              ease: "power3.inOut",
            },
            0.2
          )
          .from(
            ".about-highlight-item",
            {
              y: 18,
              opacity: 0,
              duration: 0.55,
              stagger: 0.12,
            },
            "-=0.6"
          );
      }, sectionRef);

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
          <h2 className="lg:col-span-7 text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#080F20]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="about-heading-line block">Beyond Learning.</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="about-heading-line block text-[#004654]">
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
          <div className="about-image-reveal relative overflow-hidden rounded-xl sm:rounded-2xl h-[220px] sm:h-[265px] lg:h-[290px]">
            <img
              src={aboutAcademyImg}
              alt="Software development mentor guiding students during a practical coding session at CCWS Academy"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-[50%_55%]"
            />
          </div>

          {/* Right Side (40%): Numbered Learning Highlights */}
          <div className="flex flex-col">
            {learningHighlights.map((item, index) => {
              const isLast = index === learningHighlights.length - 1;
              return (
                <div
                  key={item.number}
                  className={`about-highlight-item flex items-start gap-4 sm:gap-5 ${
                    isLast
                      ? "pt-4"
                      : index === 0
                        ? "pb-4 border-b border-slate-200/80"
                        : "py-4 border-b border-slate-200/80"
                  }`}
                >
                  <span className="text-2xl sm:text-[26px] font-semibold tracking-tight text-[#EA580C] tabular-nums leading-none shrink-0 w-9 pt-0.5">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-base sm:text-[17px] font-semibold text-[#004654] tracking-tight leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[#52616B] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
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
