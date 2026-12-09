import { useLayoutEffect, useRef } from "react";
import {
  BookOpen,
  Code2,
  GraduationCap,
  Layers,
  MessagesSquare,
  UsersRound,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import whyChooseImg from "../../assets/images/whyChoose.webp";

gsap.registerPlugin(ScrollTrigger);

const leftBenefits = [
  {
    id: "expert-mentorship",
    title: "Expert Mentorship",
    description: "Learn with guidance from experienced professionals.",
    icon: UsersRound,
  },
  {
    id: "hands-on-training",
    title: "Hands-on Training",
    description: "Strengthen your skills through practical coding.",
    icon: Code2,
  },
  {
    id: "modern-curriculum",
    title: "Modern Curriculum",
    description: "Explore relevant technologies and development practices.",
    icon: BookOpen,
  },
];

const rightBenefits = [
  {
    id: "real-world-projects",
    title: "Real-World Projects",
    description: "Apply your knowledge to practical development challenges.",
    icon: Layers,
  },
  {
    id: "career-focused-skills",
    title: "Career-Focused Skills",
    description: "Prepare for your professional journey.",
    icon: GraduationCap,
  },
  {
    id: "continuous-guidance",
    title: "Continuous Guidance",
    description: "Learn with support throughout your training.",
    icon: MessagesSquare,
  },
];

const BenefitItem = ({ item, animClass, direction }) => {
  const IconComponent = item.icon;
  const hoverTranslateClass =
    direction === "left"
      ? "[@media(hover:hover)_and_(pointer:fine)]:lg:hover:translate-x-2"
      : "[@media(hover:hover)_and_(pointer:fine)]:lg:hover:-translate-x-2";

  return (
    /* Outer wrapper reserved for GSAP scroll entrance transforms */
    <div className={animClass}>
      {/* Inner wrapper handles directional hover without GSAP transform conflicts */}
      <div
        className={`group flex items-start gap-3.5 transition-transform duration-350 ease-out cursor-default ${hoverTranslateClass}`}
      >
        <div className="w-[44px] h-[44px] lg:w-[46px] lg:h-[46px] rounded-xl flex items-center justify-center shrink-0 bg-transparent text-[#EA580C] transition-all duration-350 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-[#EA580C] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-white [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-105">
          <IconComponent
            className="w-8 h-8 lg:w-[34px] lg:h-[34px]"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </div>

        <div>
          <h3 className="inline-block text-[19px] sm:text-[20px] lg:text-[21px] xl:text-[22px] font-semibold text-[#004654] tracking-tight leading-snug transition-colors duration-350 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[#EA580C]">
            <span>{item.title}</span>
            <span
              aria-hidden="true"
              className="block mt-1 h-[2px] w-full origin-left scale-x-0 bg-[#EA580C] transition-transform duration-350 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-x-100"
            />
          </h3>
          <p className="mt-1 text-[15px] lg:text-base leading-relaxed text-[#52616B]">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const AcademyWhyChoose = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        tl.from(".why-eyebrow", {
          y: 14,
          opacity: 0,
          duration: 0.7,
        })
          .from(
            ".why-heading-line",
            {
              yPercent: 108,
              duration: 0.85,
            },
            "-=0.45"
          )
          .from(
            ".why-description",
            {
              y: 16,
              opacity: 0,
              duration: 0.75,
            },
            "-=0.55"
          )
          .from(
            ".why-illustration",
            {
              scale: 0.94,
              opacity: 0,
              duration: 0.85,
            },
            "-=0.45"
          )
          .from(
            ".why-benefit-left",
            {
              x: -28,
              opacity: 0,
              duration: 0.75,
              stagger: 0.13,
            },
            "-=0.6"
          )
          .from(
            ".why-benefit-right",
            {
              x: 28,
              opacity: 0,
              duration: 0.75,
              stagger: 0.13,
            },
            "-=0.75"
          );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academy-why-choose"
      aria-label="Why Choose CCWS Academy"
      className="relative w-full bg-[#FAF8F4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-9 sm:py-10 lg:py-11">
        {/* Centered Heading Area */}
        <div className="mx-auto max-w-2xl text-center mb-5 sm:mb-6 lg:mb-7">
          <div className="why-eyebrow inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5 mb-2.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
              THE CCWS ADVANTAGE
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#080F20]">
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="why-heading-line block">
                Not Just Learning.{" "}
                <span className="text-[#004654]">
                  Real Growth<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </span>
          </h2>

          <p className="why-description mt-2 text-[15px] sm:text-base leading-[1.6] text-[#52616B]">
            Discover a learning experience that goes beyond theory and prepares
            you for the world of technology.
          </p>
        </div>

        {/* Three-Column Desktop Composition (26% / 48% / 26%) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[26fr_48fr_26fr] gap-6 sm:gap-7 lg:gap-5 xl:gap-7 items-center">
          {/* Left Benefits (3) */}
          <div className="order-2 lg:order-1 space-y-5 lg:space-y-6">
            {leftBenefits.map((item) => (
              <BenefitItem
                key={item.id}
                item={item}
                animClass="why-benefit-left"
                direction="left"
              />
            ))}
          </div>

          {/* Center Illustration (48% on Desktop, Top on Mobile/Tablet) */}
          <div className="order-1 sm:col-span-2 lg:col-span-1 lg:order-2 flex items-center justify-center">
            <div className="why-illustration flex items-center justify-center w-full">
              <img
                src={whyChooseImg}
                alt="Software development mentor guiding coding students at CCWS Academy"
                loading="lazy"
                decoding="async"
                className="w-full max-w-[350px] sm:max-w-[440px] lg:max-w-[520px] xl:max-w-[590px] h-auto object-contain select-none transition-transform duration-500 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right Benefits (3) */}
          <div className="order-3 lg:order-3 space-y-5 lg:space-y-6">
            {rightBenefits.map((item) => (
              <BenefitItem
                key={item.id}
                item={item}
                animClass="why-benefit-right"
                direction="right"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyWhyChoose;
