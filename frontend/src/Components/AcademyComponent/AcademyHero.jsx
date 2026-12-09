import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import gsap from "gsap";

import academyHero from "../../assets/images/ccws-academy.webp";

const AcademyHero = ({ onEnquireClick }) => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        tl.from(".academy-eyebrow", {
          y: 14,
          opacity: 0,
          duration: 0.45,
        })
          .from(
            ".academy-heading-line",
            {
              yPercent: 108,
              duration: 0.85,
              stagger: 0.12,
            },
            "-=0.2"
          )
          .from(
            ".academy-underline-primary",
            {
              strokeDashoffset: 1,
              duration: 0.65,
              ease: "power2.out",
            },
            "-=0.4"
          )
          .from(
            ".academy-underline-secondary",
            {
              strokeDashoffset: 1,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.35"
          )
          .from(
            ".academy-content-reveal",
            {
              y: 18,
              opacity: 0,
              duration: 0.6,
              stagger: 0.1,
            },
            "-=0.45"
          )
          .from(
            ".academy-image-reveal",
            {
              clipPath: "inset(0 100% 0 0)",
              duration: 1.1,
              ease: "power3.inOut",
            },
            0.15
          )
          .from(
            ".academy-hero-image",
            {
              scale: 1.07,
              duration: 1.3,
            },
            0.15
          );
      }, heroRef);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full overflow-hidden bg-[#FAF8F4] pt-[90px] lg:pt-[80px]"
    >
      {/* Main Container aligned with Navbar */}
      <div className="relative mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-11">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-14">
          {/* Left Content */}
          <div className="relative z-10">
            {/* Eyebrow */}
            <div className="academy-eyebrow mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
                WELCOME TO CCWS ACADEMY
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-[clamp(3rem,5.8vw,5.375rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-[#080F20]">
              <span className="block overflow-hidden pb-[0.03em]">
                <span className="academy-heading-line block">Learn.</span>
              </span>

              <span className="block overflow-hidden pb-[0.03em]">
                <span className="academy-heading-line block">Grow.</span>
              </span>

              <span className="block overflow-hidden pb-[0.03em]">
                <span className="academy-heading-line block text-[#004654]">
                  Build<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </h1>

            {/* Double-Stroke Curved Editorial Underline */}
            <svg
              viewBox="0 0 244 22"
              fill="none"
              aria-hidden="true"
              className="mt-2 mb-4 sm:mb-5 h-auto w-[190px] sm:w-[225px] lg:w-[244px]"
            >
              <path
                className="academy-underline-primary"
                d="M4 10 Q122 2 240 8"
                stroke="#EA580C"
                strokeWidth="3.5"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="0"
              />
              <path
                className="academy-underline-secondary"
                d="M28 18 Q128 12 214 16"
                stroke="#EA580C"
                strokeWidth="2"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1"
                strokeDashoffset="0"
              />
            </svg>

            {/* Description */}
            <p className="academy-content-reveal max-w-[540px] text-[15px] leading-[1.7] text-[#52616B] sm:text-base lg:text-[16.5px]">
              Build practical development skills, explore modern technologies,
              and turn your ideas into real-world digital experiences with CCWS
              Academy.
            </p>

            {/* CTA Buttons */}
            <div className="academy-content-reveal mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#academy-courses"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-transparent bg-[#004654] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#00343E]"
              >
                <span>Explore Courses</span>
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#academy-enquiry"
                onClick={(event) => {
                  if (onEnquireClick) {
                    event.preventDefault();
                    onEnquireClick();
                  }
                }}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#004654]/30 px-6 py-3.5 text-sm font-semibold text-[#004654] transition-colors duration-300 hover:border-[#004654] hover:bg-[#004654]/5"
              >
                <span>Enquire Now</span>
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="academy-image-reveal relative overflow-hidden rounded-xl sm:rounded-2xl">
            {/* Main Hero Image */}
            <div className="relative h-[260px] overflow-hidden sm:h-[340px] lg:h-[410px]">
              <img
                src={academyHero}
                alt="Student learning software development using a laptop"
                className="academy-hero-image h-full w-full object-cover object-[50%_45%]"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Compact Editorial Caption Strip */}
            <div className="bg-[#004654] px-5 py-3.5 sm:px-6">
              <h2 className="text-base font-semibold leading-tight text-white sm:text-[18px]">
                Turn Your Ideas Into Code.
              </h2>
              <p className="mt-0.5 text-xs tracking-wide text-white/75 sm:text-[13px]">
                Learn. Practice. Build.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyHero;
