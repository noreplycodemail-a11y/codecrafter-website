import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AcademyCTA = ({ onEnquireClick }) => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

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
              start: "top 85%",
              once: true,
            },
          });

          tl.from(".cta-eyebrow", {
            y: 12,
            opacity: 0,
            duration: 0.5,
          })
            .from(
              ".cta-eyebrow-line",
              {
                scaleX: 0,
                duration: 0.55,
              },
              "-=0.35"
            )
            .from(
              ".cta-heading-line",
              {
                yPercent: 108,
                duration: 0.75,
              },
              "-=0.35"
            )
            .from(
              ".cta-supporting",
              {
                y: 14,
                opacity: 0,
                duration: 0.55,
                stagger: 0.1,
              },
              "-=0.45"
            )
            .from(
              ".cta-button-reveal",
              {
                y: 14,
                scale: 0.96,
                opacity: 0,
                duration: 0.55,
              },
              "-=0.35"
            )
            .from(
              ".cta-tagline-reveal",
              {
                opacity: 0,
                duration: 0.5,
              },
              "-=0.25"
            );

          gsap.set(".cta-fill-overlay", {
            clipPath: "inset(0 100% 0 0)",
          });

          // Use a timeline-backed ScrollTrigger so initialization batches safely alongside preceding section timelines
          const fillTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          fillTl.to(".cta-fill-overlay", {
            clipPath: "inset(0 0% 0 0)",
            duration: 2.5,
            ease: "power2.inOut",
          });
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyCTA animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academy-enquiry"
      aria-label="CCWS Academy Call to Action"
      className="relative w-full bg-[#F0F7F9] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-8 sm:py-9 lg:py-10 text-center flex flex-col items-center">
        {/* Top Eyebrow with Thin Dark Teal Lines */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-2">
          <span
            aria-hidden="true"
            className="cta-eyebrow-line origin-right w-7 sm:w-10 h-px bg-[#004654]/50"
          />
          <span className="cta-eyebrow text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#004654]">
            MAKE YOUR NEXT MOVE
          </span>
          <span
            aria-hidden="true"
            className="cta-eyebrow-line origin-left w-7 sm:w-10 h-px bg-[#004654]/50"
          />
        </div>

        {/* Oversized Signature Outline & Gradient Sweep Typography */}
        <div className="w-full overflow-hidden flex justify-center">
          <div className="relative inline-block">
            {/* Base Layer: Section-Matched Hollow Fill with Clean Outer Teal Outline */}
            <p
              style={{
                color: "#F0F7F9",
                WebkitTextFillColor: "#F0F7F9",
                WebkitTextStroke: "2.2px rgba(0, 70, 84, 0.45)",
                paintOrder: "stroke fill",
              }}
              className="text-[clamp(2.65rem,8.4vw,7.75rem)] font-bold leading-[0.95] tracking-[-0.03em] whitespace-nowrap select-none"
            >
              WHAT&apos;S NEXT?
            </p>

            {/* Overlay Layer: Continuous Left-to-Right Brand Gradient Sweep */}
            <p
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, #004654 0%, #00758A 60%, #009EB5 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
              }}
              className="cta-fill-overlay pointer-events-none absolute inset-0 text-[clamp(2.65rem,8.4vw,7.75rem)] font-bold leading-[0.95] tracking-[-0.03em] whitespace-nowrap select-none"
            >
              WHAT&apos;S NEXT?
            </p>
          </div>
        </div>

        {/* Main Heading */}
        <h2 className="mt-1 sm:mt-1.5 text-2xl sm:text-3xl lg:text-[40px] font-semibold leading-[1.15] tracking-[-0.03em] text-[#111111]">
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="cta-heading-line block">
              Your Future Starts{" "}
              <span className="text-[#EA580C]">Here.</span>            </span>
          </span>
        </h2>

        {/* Supporting Content */}
        <div className="mt-2.5 max-w-xl space-y-1">
          <p className="cta-supporting text-[15px] sm:text-base font-medium text-[#080F20]/85">
            The right skills. The right guidance. A new beginning.
          </p>
          <p className="cta-supporting text-sm sm:text-[15px] leading-relaxed text-[#52616B]">
            Take your first step towards a future in technology with CCWS
            Academy.
          </p>
        </div>

        {/* Premium Orange Pill CTA Button */}
        <div className="cta-button-reveal mt-5 sm:mt-6">
          <button
            type="button"
            onClick={onEnquireClick}
            className="group inline-flex items-center gap-3.5 rounded-full bg-[#C2410C] pl-7 pr-2 h-[54px] text-[15px] font-semibold text-white transition-colors duration-350 ease-out hover:bg-[#9A3412] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
          >
            <span>Enquire Now</span>
            <span className="w-10 h-10 rounded-full bg-white text-[#C2410C] flex items-center justify-center transition-colors duration-350 ease-out group-hover:bg-[#FFEDD5]">
              <ArrowUpRight
                size={18}
                strokeWidth={2.2}
                className="transition-transform duration-350 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
              />
            </span>
          </button>
        </div>

        {/* Bottom Tagline with Thin Horizontal Lines */}
        <div className="cta-tagline-reveal mt-6 w-full max-w-md flex items-center justify-center gap-4">
          <span className="h-px flex-1 bg-[#DCE7E8]" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#004654]/80 whitespace-nowrap">
            LEARN. BUILD. BECOME.
          </p>
          <span className="h-px flex-1 bg-[#DCE7E8]" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default AcademyCTA;
