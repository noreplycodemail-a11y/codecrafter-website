import { useId, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, Code2, GraduationCap } from "lucide-react";

import firstStudentImg from "../../assets/images/first-student.webp";
import secondStudentImg from "../../assets/images/sec-student.webp";

const features = [
  {
    title: "Practical Learning",
    subtitle: "Build Real-World Skills",
    icon: Code2,
  },
  {
    title: "Career-Focused Training",
    subtitle: "Learn. Build. Grow.",
    icon: GraduationCap,
  },
];

const easeCurve = [0.22, 1, 0.36, 1];

/**
 * Editorial capsule frame with thin 2px accent border, soft tinted background,
 * and directional masked reveal for student imagery.
 */
const StudentCapsule = ({
  imageSrc,
  alt,
  capsuleClass,
  positionClass,
  imgClass,
  revealDirection,
  delay,
  isInView,
  reducedMotion,
}) => {
  const hiddenClip =
    revealDirection === "top-to-bottom"
      ? "inset(0% 0% 100% 0%)"
      : "inset(100% 0% 0% 0%)";

  const hiddenY = revealDirection === "top-to-bottom" ? -14 : 14;
  const shouldReveal = reducedMotion || isInView;

  return (
    <div
      className={`absolute z-10 w-[152px] h-[216px] sm:w-[186px] sm:h-[264px] lg:w-[214px] lg:h-[304px] xl:w-[244px] xl:h-[344px] rounded-full border-2 overflow-hidden shadow-xs ${capsuleClass} ${positionClass}`}
    >
      <motion.div
        className="w-full h-full flex items-end justify-center overflow-hidden"
        initial={
          reducedMotion
            ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }
            : { opacity: 0.25, clipPath: hiddenClip, y: hiddenY }
        }
        animate={
          shouldReveal
            ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }
            : { opacity: 0.25, clipPath: hiddenClip, y: hiddenY }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.8, delay, ease: easeCurve }
        }
      >
        <img
          src={imageSrc}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover mix-blend-multiply select-none pointer-events-none ${imgClass}`}
        />
      </motion.div>
    </div>
  );
};

const AcademyIntro = () => {
  const sectionRef = useRef(null);
  const circlePathId = useId();
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, amount: "some" });
  const shouldAnimateIn = shouldReduceMotion || isInView;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { staggerChildren: 0.1, delayChildren: 0.05 },
    },
  };

  const fadeUpVariants = {
    hidden: shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.55, ease: easeCurve },
    },
  };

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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={shouldAnimateIn ? "visible" : "hidden"}
            className="flex flex-col items-start text-left"
          >
            {/* Eyebrow */}
            <motion.div
              variants={fadeUpVariants}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#004658]/8 border border-[#004658]/15 text-[#004658] text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C]" />
              <span>Introducing CCWS Academy</span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={fadeUpVariants}
              className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-bold text-slate-950 tracking-[-0.035em] leading-[1.14] mb-3.5 max-w-xl"
            >
              Empowering the{" "}
              <span className="text-[#004658]">
                Next Generation of Developers
                <span className="text-[#EA580C]">.</span>
              </span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={fadeUpVariants}
              className="text-[15px] sm:text-base lg:text-[16.5px] text-slate-600 font-normal leading-relaxed max-w-xl mb-5.5"
            >
              Start your journey into the world of technology with CCWS Academy.
              Explore development courses designed to build strong technical
              foundations, enhance practical skills, and transform your
              knowledge into real-world applications.
            </motion.p>

            {/* Minimal Horizontally Aligned Feature Highlights */}
            <motion.div
              variants={fadeUpVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-7 w-full max-w-lg mb-6"
            >
              {features.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#004658]/10 text-[#004658] flex items-center justify-center shrink-0 mt-0.5">
                      <IconComponent className="w-5 h-5" strokeWidth={1.9} />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 tracking-tight leading-snug">
                        {feature.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-slate-500 font-medium mt-0.5">
                        {feature.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={fadeUpVariants}>
              <Link
                to="/academy"
                className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-[#004658] text-white font-semibold text-sm shadow-md shadow-[#004658]/20 hover:bg-[#003442] hover:shadow-lg hover:shadow-[#004658]/25 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Explore Academy</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </Link>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN (~52%): Editorial Staggered Student Capsule Composition */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative w-[330px] h-[272px] sm:w-[420px] sm:h-[336px] lg:w-[476px] lg:h-[376px] xl:w-[548px] xl:h-[420px] max-w-full">
              {/* Thin Decorative Connecting Capsule Outline Behind Both Students */}
              <motion.div
                aria-hidden="true"
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.94 }
                }
                animate={
                  shouldAnimateIn
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.94 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.75, ease: easeCurve }
                }
                className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
              >
                <div className="w-[196px] h-[284px] sm:w-[244px] sm:h-[354px] lg:w-[276px] lg:h-[400px] xl:w-[310px] xl:h-[448px] rounded-full border-[1.5px] border-[#004658]/22 -rotate-[28deg]" />
              </motion.div>

              {/* Top-Left Capsule: Male Student (Soft Teal + 2px Deep Teal Border) */}
              <StudentCapsule
                imageSrc={firstStudentImg}
                alt="CCWS Academy male student holding books"
                capsuleClass="bg-[#E2F2F4] border-[#004658]/80"
                positionClass="top-0 left-2 sm:left-3 lg:left-4 xl:left-6"
                imgClass="object-[50%_10%] scale-[1.22] origin-top"
                revealDirection="top-to-bottom"
                delay={0.12}
                isInView={isInView}
                reducedMotion={shouldReduceMotion}
              />

              {/* Bottom-Right Capsule: Female Student (Soft Peach + 2px Orange Border) */}
              <StudentCapsule
                imageSrc={secondStudentImg}
                alt="CCWS Academy female student holding books"
                capsuleClass="bg-[#FCECE3] border-[#EA580C]/80"
                positionClass="bottom-0 right-0"
                imgClass="object-bottom scale-[1.03] origin-bottom"
                revealDirection="bottom-to-top"
                delay={0.26}
                isInView={isInView}
                reducedMotion={shouldReduceMotion}
              />

              {/* Bottom-Left Circular Rotating Badge */}
              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.88 }
                }
                animate={
                  shouldAnimateIn
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.88 }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.3, ease: easeCurve }
                }
                className="absolute bottom-1 left-0 sm:bottom-2 sm:left-0 lg:bottom-2 lg:left-0 xl:bottom-2 xl:left-0 z-20 w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] lg:w-[102px] lg:h-[102px] xl:w-[108px] xl:h-[108px] rounded-full bg-white/95 border border-[#004658]/15 shadow-xs flex items-center justify-center"
              >
                <motion.svg
                  viewBox="0 0 140 140"
                  className="w-full h-full overflow-visible"
                  animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                  transition={
                    shouldReduceMotion
                      ? undefined
                      : { duration: 22, repeat: Infinity, ease: "linear" }
                  }
                  aria-label="Learn, Build, Grow, CCWS Academy"
                >
                  <defs>
                    <path
                      id={circlePathId}
                      d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    />
                  </defs>
                  <text
                    fill="#004658"
                    fontSize="9.2"
                    fontWeight="700"
                    letterSpacing="2.6"
                  >
                    <textPath href={`#${circlePathId}`} startOffset="0%">
                      LEARN • BUILD • GROW • CCWS ACADEMY •
                    </textPath>
                  </text>
                </motion.svg>

                {/* Minimal Center Accent Disc */}
                <span
                  aria-hidden="true"
                  className="absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#004658]/10 text-[#004658] flex items-center justify-center"
                >
                  <GraduationCap
                    className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                    strokeWidth={2}
                  />
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyIntro;
