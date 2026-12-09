import { useId, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Check,
  Code2,
  GraduationCap,
  UsersRound,
} from "lucide-react";

import AcademyEnquiryModal from "../AcademyComponent/AcademyEnquiryModal";
import studentGroupImg from "../../assets/images/image (8).webp";

gsap.registerPlugin(ScrollTrigger);

const highlights = [
  {
    title: "Industry-Oriented Training",
    icon: GraduationCap,
  },
  {
    title: "Hands-on Live Projects",
    icon: Code2,
  },
  {
    title: "Expert Mentorship",
    icon: UsersRound,
  },
];

const floatingCards = [
  {
    title: "Expert Mentorship",
    subtitle: "Learn with guidance",
    icon: UsersRound,
    iconWrapClass: "bg-[#004654]/10 text-[#004654]",
    positionClass: "top-0 right-0 sm:top-2 sm:right-1",
  },
  {
    title: "Live Projects",
    subtitle: "Hands-on experience",
    icon: Code2,
    iconWrapClass: "bg-[#EA580C]/12 text-[#EA580C]",
    positionClass: "top-[57%] right-0 sm:top-[56%] sm:right-0",
  },
  {
    title: "Industry-Oriented",
    subtitle: "Practical training",
    icon: GraduationCap,
    iconWrapClass: "bg-[#004654]/10 text-[#004654]",
    positionClass: "bottom-2 left-0 sm:bottom-3 sm:left-0",
  },
];

const ORGANIC_BLOB_PATH =
  "M 220.0,74.0 C 236.7,72.3 251.7,90.0 272.0,82.0 C 292.3,74.0 314.3,28.7 342.0,26.0 C 369.7,23.3 417.0,49.0 438.0,66.0 C 459.0,83.0 453.0,108.0 468.0,128.0 C 483.0,148.0 515.3,162.0 528.0,186.0 C 540.7,210.0 546.7,242.0 544.0,272.0 C 541.3,302.0 533.0,342.7 512.0,366.0 C 491.0,389.3 453.3,403.3 418.0,412.0 C 382.7,420.7 340.5,418.3 300.0,418.0 C 259.5,417.7 209.7,420.3 175.0,410.0 C 140.3,399.7 108.8,378.7 92.0,356.0 C 75.2,333.3 70.7,299.0 74.0,274.0 C 77.3,249.0 103.0,229.3 112.0,206.0 C 121.0,182.7 118.0,153.0 128.0,134.0 C 138.0,115.0 156.7,102.0 172.0,92.0 C 187.3,82.0 203.3,75.7 220.0,74.0 Z";

const ORGANIC_OUTLINE_PATH =
  "M 219.0,63.6 C 235.9,61.7 247.8,80.2 268.2,72.2 C 288.5,64.2 311.6,17.9 341.0,15.5 C 370.4,13.2 422.0,40.1 444.6,57.8 C 467.2,75.5 461.0,101.2 476.4,121.7 C 491.8,142.2 524.3,155.9 537.3,181.1 C 550.3,206.3 557.4,240.9 554.5,272.9 C 551.5,304.9 542.1,348.1 519.8,373.0 C 497.5,397.9 457.1,413.0 420.5,422.2 C 383.9,431.4 341.3,428.9 299.9,428.5 C 258.5,428.1 208.1,431.1 172.0,420.1 C 135.9,409.0 101.6,386.8 83.6,362.3 C 65.5,337.7 60.5,299.3 63.6,272.6 C 66.7,245.9 93.0,226.1 102.2,202.2 C 111.4,178.3 108.0,148.9 118.7,129.1 C 129.4,109.3 149.6,94.1 166.3,83.2 C 183.0,72.3 202.0,65.4 219.0,63.6 Z";

const AcademyIntro = () => {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const blobGradientId = useId();

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current || !leftColRef.current || !rightColRef.current) {
        return;
      }

      const ctx = gsap.context(() => {
        const leftTl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        leftTl
          .from(".academy-intro-eyebrow", {
            y: 12,
            opacity: 0,
            duration: 0.42,
          })
          .from(
            ".academy-intro-eyebrow-line",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.52,
              ease: "power2.out",
            },
            "-=0.22"
          )
          .from(
            ".academy-intro-heading-line",
            {
              yPercent: 108,
              duration: 0.78,
              stagger: 0.11,
            },
            "-=0.34"
          )
          .from(
            ".academy-intro-signature",
            {
              y: 16,
              opacity: 0,
              duration: 0.5,
            },
            "-=0.44"
          )
          .from(
            ".academy-intro-progress-active",
            {
              scaleX: 0,
              transformOrigin: "left center",
              duration: 0.62,
              ease: "power2.out",
            },
            "-=0.22"
          )
          .from(
            ".academy-intro-description",
            {
              y: 14,
              opacity: 0,
              duration: 0.48,
            },
            "-=0.36"
          )
          .from(
            ".academy-intro-highlight",
            {
              y: 14,
              opacity: 0,
              duration: 0.45,
              stagger: 0.09,
            },
            "-=0.3"
          )
          .from(
            ".academy-intro-cta",
            {
              y: 14,
              opacity: 0,
              duration: 0.46,
            },
            "-=0.24"
          );

        const rightTl = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
          scrollTrigger: {
            trigger: rightColRef.current,
            start: "top 84%",
            once: true,
          },
        });

        rightTl
          .from(".academy-intro-blob-fill", {
            scale: 0.92,
            opacity: 0,
            duration: 0.72,
            transformOrigin: "center center",
          })
          .fromTo(
            ".academy-intro-blob-outline",
            {
              scale: 0.96,
              opacity: 0,
              strokeDashoffset: 32,
              transformOrigin: "center center",
            },
            {
              scale: 1,
              opacity: 1,
              strokeDashoffset: 0,
              duration: 0.78,
              ease: "power2.out",
            },
            "-=0.52"
          )
          .fromTo(
            ".academy-intro-student-mask",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              y: 18,
              opacity: 0.35,
            },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              opacity: 1,
              duration: 0.85,
            },
            "-=0.55"
          )
          .from(
            ".academy-intro-float-card",
            {
              y: 14,
              scale: 0.96,
              opacity: 0,
              duration: 0.48,
              stagger: 0.12,
            },
            "-=0.4"
          );

        const floatBobs = gsap.utils.toArray(
          ".academy-intro-float-bob",
          rightColRef.current
        );
        floatBobs.forEach((el, index) => {
          gsap.to(el, {
            y: index % 2 === 0 ? -4 : 4,
            duration: 3.0 + index * 0.3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.25,
          });
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academy-intro"
      aria-label="Introducing CCWS Academy"
      className="relative w-full py-10 sm:py-12 lg:py-12 bg-[#FAF8F4] overflow-hidden"
    >
      {/* Subtle bottom divider transitioning naturally into TechMarquee */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pointer-events-none"
      >
        <div className="h-px w-full bg-gradient-to-r from-transparent via-[#004658]/15 to-transparent" />
      </div>

      {/* Inner container matches Navbar's exact max-width and horizontal padding */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[48fr_52fr] gap-8 lg:gap-8 xl:gap-10 items-center">
          {/* LEFT COLUMN (~48%): Academy Introduction Content */}
          <div
            ref={leftColRef}
            className="flex flex-col items-start text-left min-w-0"
          >
            {/* Minimal Editorial Eyebrow */}
            <div className="academy-intro-eyebrow inline-flex items-center gap-2.5 mb-3 max-w-full">
              <span
                className="w-2 h-2 rounded-full bg-[#EA580C] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#004654] leading-none">
                INTRODUCING CCWS ACADEMY
              </span>
              <span
                aria-hidden="true"
                className="academy-intro-eyebrow-line h-px w-8 sm:w-14 bg-[#004654]/30 shrink-0"
              />
            </div>

            {/* Main Heading */}
            <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] xl:text-[52px] font-bold tracking-[-0.03em] leading-[1.08] not-italic mb-4 max-w-full">
              <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                <span className="academy-intro-heading-line block text-[#080F20]">
                  Build Your Future
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.04em] -mb-[0.04em]">
                <span className="academy-intro-heading-line block text-[#004654]">
                  in Technology<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </h2>

            {/* Premium Subheading Signature Block */}
            <div className="academy-intro-signature w-full max-w-[460px] rounded-[11px] bg-[#E7EDEB] px-4 py-3.5 sm:px-[18px] sm:py-4 mb-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-[10px] bg-[#004654] flex items-center justify-center shrink-0">
                  <Code2
                    className="w-5 h-5 sm:w-6 sm:h-6 text-white"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] sm:text-[16px] font-semibold not-italic text-[#004654] leading-snug">
                    Learn. Code.
                  </p>
                  <p className="text-[15px] sm:text-[16px] font-semibold italic text-[#004654] leading-snug">
                    Build Real-World Projects.
                  </p>
                </div>
              </div>
              <div
                aria-hidden="true"
                className="mt-3 mx-auto w-full h-[2.5px] rounded-full bg-[#C8D5D2] overflow-hidden"
              >
                <div className="academy-intro-progress-active h-full w-1/3 rounded-full bg-[#EA580C]" />
              </div>
            </div>

            {/* Description */}
            <p className="academy-intro-description text-[14.5px] sm:text-[15.5px] text-slate-600 font-normal leading-[1.6] max-w-xl mb-4">
              Start your journey in software development with CCWS Academy. Gain
              practical coding skills, work on real-world projects and develop
              the confidence to step into the IT industry.
            </p>

            {/* Three Vertical Highlights */}
            <ul className="flex flex-col gap-2.5 w-full max-w-[460px] mb-5">
              {highlights.map((item) => {
                const IconComponent = item.icon;
                return (
                  <li
                    key={item.title}
                    className="academy-intro-highlight flex items-center gap-3"
                  >
                    <span className="w-8 h-8 rounded-full border border-[#004654]/25 flex items-center justify-center shrink-0 text-[#004654]">
                      <IconComponent
                        className="w-4 h-4"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-[14.5px] sm:text-[15px] font-semibold text-[#080F20] leading-snug">
                      {item.title}
                    </span>
                    <Check
                      className="ml-auto w-4 h-4 text-[#004654] shrink-0"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  </li>
                );
              })}
            </ul>

            {/* CTA Buttons */}
            <div className="academy-intro-cta flex flex-wrap items-center gap-3 sm:gap-3.5">
              <Link
                to="/academy#academy-courses"
                className="group inline-flex items-center justify-center gap-2 h-[44px] sm:h-[46px] px-5 sm:px-6 rounded-[9px] bg-[#004654] hover:bg-[#00343F] text-white font-semibold text-[14px] transition-colors duration-200"
              >
                <span>Explore Courses</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() => setIsEnquiryModalOpen(true)}
                className="inline-flex items-center justify-center h-[44px] sm:h-[46px] px-5 sm:px-6 rounded-[9px] bg-[#EA580C] hover:bg-[#C2410C] text-white font-semibold text-[14px] transition-colors duration-200 cursor-pointer"
              >
                Enquire for Admission
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN (~52%): Student Group Visual Composition */}
          <div
            ref={rightColRef}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[375px] sm:max-w-[500px] lg:max-w-[560px] xl:max-w-[610px] pt-5 sm:pt-6">
              {/* Irregular Warm Orange Organic SVG Blob with Muted Teal Dashed Outline */}
              <svg
                viewBox="25 4 565 426"
                fill="none"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 w-full h-auto pointer-events-none z-0 overflow-visible"
              >
                <defs>
                  <linearGradient
                    id={blobGradientId}
                    x1="50%"
                    y1="0%"
                    x2="50%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#FFD9A8" />
                    <stop offset="50%" stopColor="#F5BB79" />
                    <stop offset="100%" stopColor="#E9A052" />
                  </linearGradient>
                </defs>
                <path
                  d={ORGANIC_BLOB_PATH}
                  fill={`url(#${blobGradientId})`}
                  className="academy-intro-blob-fill"
                />
                <path
                  d={ORGANIC_OUTLINE_PATH}
                  stroke="#004654"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="academy-intro-blob-outline"
                />
              </svg>

              {/* Transparent Student Group Cutout */}
              <div className="academy-intro-student-mask relative z-10 w-[92%] sm:w-[94%] mx-auto flex justify-center items-end">
                <img
                  src={studentGroupImg}
                  alt="CCWS Academy students smiling together with notebooks and laptop"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block object-contain object-bottom select-none pointer-events-none"
                />
              </div>

              {/* Three Floating Info Cards */}
              {floatingCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`academy-intro-float-card absolute z-20 ${card.positionClass}`}
                  >
                    <div className="academy-intro-float-bob flex items-center gap-2 sm:gap-2.5 rounded-[13px] bg-white border border-slate-200/80 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 shadow-[0_12px_28px_-6px_rgba(8,15,32,0.11),0_2px_6px_-1px_rgba(8,15,32,0.04)]">
                      <span
                        className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center shrink-0 ${card.iconWrapClass}`}
                      >
                        <IconComponent
                          className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] sm:text-[14px] font-semibold text-[#004654] leading-tight whitespace-nowrap">
                          {card.title}
                        </p>
                        <p className="text-[10.5px] sm:text-[12px] font-normal text-[#52616B] leading-tight mt-0.5 whitespace-nowrap">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Shared Academy Enquiry Modal */}
      {isEnquiryModalOpen && (
        <AcademyEnquiryModal
          isOpen={isEnquiryModalOpen}
          onClose={() => setIsEnquiryModalOpen(false)}
        />
      )}
    </section>
  );
};

export default AcademyIntro;
