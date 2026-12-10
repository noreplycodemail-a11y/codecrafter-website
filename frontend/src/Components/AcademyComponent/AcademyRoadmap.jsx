import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers,
  MessagesSquare,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const learningStages = [
  {
    number: "01",
    title: "Basics",
    description: "Build strong programming fundamentals.",
    icon: Code2,
  },
  {
    number: "02",
    title: "Projects",
    description: "Apply your coding skills through practical projects.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Advanced",
    description: "Explore advanced concepts and development practices.",
    icon: GraduationCap,
  },
  {
    number: "04",
    title: "Portfolio",
    description: "Showcase your skills through a professional portfolio.",
    icon: BriefcaseBusiness,
  },
  {
    number: "05",
    title: "Placement Help",
    description:
      "Prepare for career opportunities with resume and interview guidance.",
    icon: MessagesSquare,
  },
];

const AcademyRoadmap = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const horizontalProgressRef = useRef(null);
  const verticalTrackRef = useRef(null);
  const verticalProgressRef = useRef(null);
  const firstIconRef = useRef(null);
  const lastIconRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(learningStages.length - 1);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const updateVerticalTrack = useCallback(() => {
    const firstEl = firstIconRef.current;
    const lastEl = lastIconRef.current;
    const trackEl = verticalTrackRef.current;
    const progressEl = verticalProgressRef.current;
    if (!firstEl || !lastEl || !trackEl || !progressEl) return;

    const firstLi = firstEl.closest("li");
    const lastLi = lastEl.closest("li");
    if (!firstLi || !lastLi) return;

    const topPx = firstLi.offsetTop + firstEl.offsetHeight / 2;
    const bottomPx = lastLi.offsetTop + lastEl.offsetHeight / 2;
    const heightPx = Math.max(0, bottomPx - topPx);
    const leftPx = firstEl.offsetWidth / 2 - 1;

    [trackEl, progressEl].forEach((el) => {
      el.style.top = `${topPx.toFixed(1)}px`;
      el.style.left = `${leftPx.toFixed(1)}px`;
      el.style.height = `${heightPx.toFixed(1)}px`;
    });
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    updateVerticalTrack();

    const timelineEl = timelineRef.current;
    let resizeObserver = null;
    if (timelineEl && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        updateVerticalTrack();
      });
      resizeObserver.observe(timelineEl);
    }

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {}, sectionRef);

      try {
        ctx.add(() => {
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          tl.fromTo(
            ".roadmap-eyebrow",
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.5 },
            0
          )
            .fromTo(
              ".roadmap-heading-reveal",
              { y: 18, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.65 },
              0.1
            )
            .fromTo(
              ".roadmap-subtitle-reveal",
              { y: 16, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.6 },
              0.22
            )
            .call(() => setActiveIndex(0), null, 0.35);

          if (horizontalProgressRef.current) {
            tl.fromTo(
              horizontalProgressRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: 1.45, ease: "power2.inOut" },
              0.35
            );
          }

          if (verticalProgressRef.current) {
            tl.fromTo(
              verticalProgressRef.current,
              { scaleY: 0 },
              { scaleY: 1, duration: 1.45, ease: "power2.inOut" },
              0.35
            );
          }

          const stageEls = gsap.utils.toArray(".roadmap-stage", sectionRef.current);
          stageEls.forEach((stageEl, index) => {
            const stepTime = 0.35 + index * 0.32;
            const iconEl = stageEl.querySelector(".roadmap-icon-reveal");

            tl.call(() => setActiveIndex(index), null, stepTime).fromTo(
              stageEl,
              { y: 16, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.5 },
              stepTime
            );

            if (iconEl) {
              tl.fromTo(
                iconEl,
                { scale: 0.9 },
                {
                  scale: 1,
                  duration: 0.5,
                  ease: "power3.out",
                  transformOrigin: "center center",
                },
                stepTime
              );
            }
          });
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyRoadmap animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      media.revert();
    };
  }, [updateVerticalTrack]);

  return (
    <section
      ref={sectionRef}
      id="academy-roadmap"
      aria-label="CCWS Academy learning journey"
      className="relative w-full overflow-hidden"
      style={{
        background:
          "linear-gradient(115deg, #00343D 0%, #004654 55%, #003D48 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-[72px]">
        <div className="mx-auto max-w-4xl text-center">
          <div className="roadmap-eyebrow inline-flex items-center gap-2 rounded-full border border-[#A4DCE5]/25 bg-white/8 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#A4DCE5] sm:text-xs">
              YOUR LEARNING JOURNEY
            </span>
          </div>

          <h2 className="roadmap-heading-reveal mt-3.5 text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
            From Your First Line of Code to{" "}
            <span className="text-[#FB923C]">
              Your First Career Opportunity.
            </span>
          </h2>

          <p className="roadmap-subtitle-reveal mx-auto mt-3.5 max-w-3xl text-[15px] leading-[1.65] text-[#C1D5D8] sm:text-base">
            A structured learning journey designed to take you from programming
            fundamentals to practical development and career preparation.
          </p>
        </div>

        <div ref={timelineRef} className="relative mt-10 w-full lg:mt-14">
          {/* Mobile / Tablet Vertical Track & Progress Line */}
          <div
            ref={verticalTrackRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[27px] top-7 w-[2px] bg-[#A4DCE5]/20 sm:left-[31px] sm:top-8 lg:hidden"
          />
          <div
            ref={verticalProgressRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[27px] top-7 w-[2px] origin-top scale-y-0 bg-[#EA580C] sm:left-[31px] sm:top-8 lg:hidden"
          />

          {/* Desktop Horizontal Track & Progress Line (centered on 74px icon circle: 20px number + 14px mb + 37px half icon = 71px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[71px] hidden h-[2px] bg-[#A4DCE5]/20 lg:block"
          />
          <div
            ref={horizontalProgressRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[71px] hidden h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#A4DCE5]/70 via-[#EA580C] to-[#EA580C] lg:block"
          />

          <ol className="relative grid grid-cols-1 lg:grid-cols-5 lg:gap-5 xl:gap-7">
            {learningStages.map((stage, index) => {
              const IconComponent = stage.icon;
              const isStepActive =
                hoveredIndex !== null
                  ? hoveredIndex === index
                  : activeIndex === index;

              return (
                <li
                  key={stage.number}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="roadmap-stage group relative z-10 flex items-start gap-4 pb-8 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
                >
                  <div className="flex shrink-0 flex-col items-center">
                    <span
                      className={`mb-3.5 hidden h-5 text-sm font-bold leading-none tracking-[0.14em] transition-colors duration-300 lg:block xl:text-[15px] ${
                        isStepActive ? "text-[#EA580C]" : "text-[#A4DCE5]"
                      }`}
                    >
                      {stage.number}
                    </span>

                    <div className="roadmap-icon-reveal">
                      <span
                        ref={
                          index === 0
                            ? firstIconRef
                            : index === learningStages.length - 1
                              ? lastIconRef
                              : undefined
                        }
                        className={`relative flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out motion-reduce:transition-none sm:h-16 sm:w-16 lg:h-[74px] lg:w-[74px] ${
                          isStepActive
                            ? "border-[#EA580C] bg-[#EA580C] text-white shadow-[0_0_26px_rgba(234,88,12,0.45)]"
                            : "border-[#A4DCE5]/35 bg-[#00404B] text-[#A4DCE5] group-hover:border-[#EA580C] group-hover:bg-[#EA580C] group-hover:text-white"
                        }`}
                      >
                        {!isStepActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full bg-[#00758A]/30 transition-opacity duration-300 group-hover:opacity-0"
                          />
                        )}
                        <IconComponent
                          className="relative z-10 h-6 w-6 lg:h-7 lg:w-7"
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>

                  <div className="min-w-0 pt-0.5 lg:mt-5 lg:pt-0">
                    <span
                      className={`mb-1 block text-sm font-bold tracking-[0.14em] transition-colors duration-300 lg:hidden ${
                        isStepActive ? "text-[#EA580C]" : "text-[#A4DCE5]"
                      }`}
                    >
                      {stage.number}
                    </span>
                    <h3
                      className={`text-lg font-semibold leading-snug tracking-tight transition-colors duration-300 sm:text-xl ${
                        isStepActive ? "text-[#FDBA74]" : "text-white"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#C1D5D8] sm:text-[15px]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default AcademyRoadmap;
