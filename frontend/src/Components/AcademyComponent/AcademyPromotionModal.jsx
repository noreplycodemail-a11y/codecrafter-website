import { useCallback, useEffect, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  Code2,
  FolderGit2,
  GraduationCap,
  Laptop,
  Layers,
  Terminal,
  TrendingUp,
  X,
} from "lucide-react";

import academyLogo from "../../assets/images/Logo-01.png";
import studentGroupImg from "../../assets/images/image (12).webp";

const benefits = [
  {
    label: "Industry-led Training",
    icon: Laptop,
  },
  {
    label: "Real-world Projects",
    icon: Layers,
  },
  {
    label: "Career Support",
    icon: TrendingUp,
  },
];

const floatingBadges = [
  {
    id: "web-development",
    label: "Web Development",
    icon: Code2,
    positionClass: "top-1 left-2 sm:top-1.5 sm:left-2.5",
  },
  {
    id: "dsa",
    label: "DSA",
    icon: Binary,
    positionClass: "top-1 right-12 sm:top-1.5 sm:right-14",
  },
  {
    id: "python",
    label: "Python",
    icon: Terminal,
    positionClass: "bottom-1.5 left-2 sm:bottom-2.5 sm:left-2.5",
  },
  {
    id: "real-projects",
    label: "Real Projects",
    icon: FolderGit2,
    positionClass: "bottom-1.5 right-2 sm:bottom-2.5 sm:right-2.5",
  },
];

const AcademyPromotionModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const titleId = useId();
  const descriptionId = useId();
  const backdropRef = useRef(null);
  const modalRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const openTlRef = useRef(null);
  const closeTlRef = useRef(null);
  const isClosingRef = useRef(false);

  const handleRequestClose = useCallback(
    (afterClose) => {
      if (isClosingRef.current) return;

      const finishClose = () => {
        onClose();
        if (typeof afterClose === "function") {
          afterClose();
        }
      };

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion || !modalRef.current || !backdropRef.current) {
        finishClose();
        return;
      }

      isClosingRef.current = true;
      openTlRef.current?.kill();

      const tl = gsap.timeline({
        onComplete: finishClose,
      });

      tl.to(modalRef.current, {
        scale: 0.95,
        y: 12,
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
      }).to(
        backdropRef.current,
        {
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        "-=0.18"
      );

      closeTlRef.current = tl;
    },
    [onClose]
  );

  const handleExploreAcademy = useCallback(() => {
    handleRequestClose(() => {
      navigate("/academy");
    });
  }, [handleRequestClose, navigate]);

  useLayoutEffect(() => {
    if (!isOpen || !modalRef.current || !backdropRef.current) return;

    isClosingRef.current = false;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {}, modalRef);

      try {
        ctx.add(() => {
          const tl = gsap.timeline();

          tl.fromTo(
            backdropRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.28, ease: "power2.out" }
          )
            .fromTo(
              modalRef.current,
              { scale: 0.94, y: 14, opacity: 0 },
              {
                scale: 1,
                y: 0,
                opacity: 1,
                duration: 0.42,
                ease: "power3.out",
              },
              "-=0.2"
            )
            .from(
              ".promo-stagger",
              {
                y: 14,
                opacity: 0,
                duration: 0.42,
                stagger: 0.07,
                ease: "power3.out",
              },
              "-=0.24"
            )
            .from(
              ".promo-cta-group",
              {
                y: 12,
                opacity: 0,
                duration: 0.4,
                ease: "power3.out",
              },
              "-=0.22"
            )
            .fromTo(
              ".promo-image-reveal",
              {
                clipPath: "inset(100% 0% 0% 0%)",
                opacity: 0.25,
              },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: 0.72,
                ease: "power3.out",
              },
              0.22
            )
            .from(
              ".promo-badge-reveal",
              {
                y: 10,
                scale: 0.94,
                opacity: 0,
                duration: 0.4,
                stagger: 0.08,
                ease: "power2.out",
              },
              0.42
            );

          // Gentle continuous up-and-down float on technology badges
          const floatConfigs = [
            { y: -4, duration: 3.1, delay: 0.1 },
            { y: 4, duration: 3.4, delay: 0.35 },
            { y: -3.5, duration: 3.2, delay: 0.6 },
            { y: 3.5, duration: 3.5, delay: 0.25 },
          ];
          const badgeFloats = gsap.utils.toArray(".promo-badge-float", modalRef.current);
          badgeFloats.forEach((el, index) => {
            const cfg = floatConfigs[index % floatConfigs.length];
            gsap.to(el, {
              y: cfg.y,
              duration: cfg.duration,
              delay: cfg.delay,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          });

          // Subtle rotation on decorative orbital ring
          gsap.to(".promo-orbit-ring", {
            rotation: 360,
            duration: 50,
            ease: "none",
            repeat: -1,
            transformOrigin: "center center",
          });

          openTlRef.current = tl;
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyPromotionModal animation failed:", error);
      }

      return () => ctx.revert();
    });

    return () => {
      closeTlRef.current?.kill();
      openTlRef.current?.kill();
      media.revert();
    };
  }, [isOpen]);

  // Lock background scroll, manage focus restoration, Escape key, and focus trap
  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleRequestClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        const firstEl = focusable[0];
        const lastEl = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === firstEl) {
          event.preventDefault();
          lastEl.focus();
        } else if (!event.shiftKey && document.activeElement === lastEl) {
          event.preventDefault();
          firstEl.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen, handleRequestClose]);

  if (!isOpen || typeof document === "undefined") return null;

  return createPortal(
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111111]/65 backdrop-blur-[6px] p-3 sm:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleRequestClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="relative w-full max-w-[1020px] max-h-[92dvh] overflow-y-auto overflow-x-hidden md:overflow-hidden rounded-[24px] bg-[#111111] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.55)] flex flex-col md:flex-row md:min-h-[510px] lg:h-[530px]"
      >
        {/* Top-Right Circular White Close Button */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => handleRequestClose()}
          aria-label="Close CCWS Academy promotion"
          className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#111111] shadow-md transition-colors duration-200 hover:bg-[#F97316] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
        >
          <X size={18} strokeWidth={2.2} />
        </button>

        {/* Left Panel (~52%): Matte Black & Charcoal Editorial Content */}
        <div className="relative md:w-[52%] shrink-0 bg-gradient-to-br from-[#111111] via-[#161616] to-[#1C1C1C] text-white px-5 py-6 sm:px-8 sm:py-7 lg:px-10 lg:py-8 flex flex-col justify-center overflow-hidden">
          {/* Subtle Decorative Dotted Pattern (Top-Right of Left Panel) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-10 h-28 w-28 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(rgba(249, 115, 22, 0.35) 1.25px, transparent 1.25px)",
              backgroundSize: "14px 14px",
            }}
          />

          {/* Subtle Bottom-Left Orange Decorative Curve */}
          <svg
            aria-hidden="true"
            viewBox="0 0 220 140"
            fill="none"
            className="pointer-events-none absolute -bottom-2 -left-2 h-28 w-44 opacity-35"
          >
            <path
              d="M-10 130 C 45 125, 110 85, 155 20"
              stroke="#EA580C"
              strokeWidth="1.75"
              strokeDasharray="5 6"
            />
            <path
              d="M-10 145 C 65 138, 145 92, 200 10"
              stroke="#F97316"
              strokeOpacity="0.45"
              strokeWidth="1.25"
            />
          </svg>

          {/* Smooth Curved Orange Divider Between Left and Right Panels */}
          <svg
            aria-hidden="true"
            viewBox="0 0 44 530"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 -right-px z-20 hidden h-full w-10 md:block"
          >
            <path
              d="M 44 0 L 44 530 L 8 530 C 32 395, -6 255, 22 125 C 32 75, 28 32, 14 0 Z"
              fill="#FFF5EB"
            />
            <path
              d="M 14 0 C 28 32, 32 75, 22 125 C -6 255, 32 395, 8 530"
              fill="none"
              stroke="#F97316"
              strokeWidth="2.5"
              strokeOpacity="0.85"
            />
          </svg>

          {/* Top: CCWS Academy Logo */}
          <div className="promo-stagger relative z-10 pr-10 md:pr-4">
            <img
              src={academyLogo}
              alt="CCWS Academy"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain object-left"
            />
          </div>

          {/* Center: Intro Heading, Description, Benefits & CTAs */}
          <div className="relative z-10 mt-3 sm:mt-3.5 lg:mt-4 md:pr-6">
            <p className="promo-stagger text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
              Introducing
            </p>

            <h2
              id={titleId}
              className="promo-stagger mt-1.5 flex flex-wrap items-center gap-2.5 text-[28px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] tracking-[-0.03em]"
            >
              <span className="text-white">CCWS</span>{" "}
              <span className="text-[#F97316]">Academy</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#F97316]"
              >
                <GraduationCap size={19} strokeWidth={2} />
              </span>
            </h2>

            <p
              id={descriptionId}
              className="promo-stagger mt-3 max-w-[440px] text-sm sm:text-[15px] leading-[1.6] text-white/80"
            >
              A hands-on learning platform to build real skills, real projects,
              and a real career in tech.
            </p>

            {/* Three Horizontally Aligned Benefits with Thin Vertical Separators */}
            <div className="promo-stagger mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-0 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 sm:divide-x sm:divide-white/15">
              {benefits.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 sm:px-3 first:sm:pl-1 last:sm:pr-1"
                  >
                    <IconComponent
                      size={16}
                      strokeWidth={2}
                      aria-hidden="true"
                      className="shrink-0 text-[#F97316]"
                    />
                    <span className="text-xs font-medium leading-tight text-white">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="promo-cta-group mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="button"
                onClick={handleExploreAcademy}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(249,115,22,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
              >
                <span>Explore CCWS Academy</span>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              <button
                type="button"
                onClick={() => handleRequestClose()}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111111] transition-all duration-300 hover:bg-[#FFF5EB] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Continue to Home</span>
                <ArrowRight
                  size={16}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          </div>

          {/* Bottom Tagline */}
          <div className="promo-stagger relative z-10 mt-5 sm:mt-6 flex items-center gap-3 pt-3 border-t border-white/10 md:pr-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
              LEARN<span className="text-[#F97316]">.</span> BUILD
              <span className="text-[#F97316]">.</span> GROW
              <span className="text-[#F97316]">.</span>
            </p>
          </div>
        </div>

        {/* Right Panel (~48%): Warm Cream Visual Stage with Student Image & Floating Badges */}
        <div className="relative md:w-[48%] bg-[#FFF5EB] px-3 pt-4 pb-4 sm:px-5 sm:pt-5 sm:pb-5 md:px-3.5 md:pt-4 md:pb-4 flex items-center justify-center overflow-hidden">
          {/* Very Subtle Orange Radial Glow Behind Student Image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[88%] w-[88%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 52% 50%, rgba(249, 115, 22, 0.16) 0%, rgba(234, 88, 12, 0.06) 46%, rgba(255, 245, 235, 0) 74%)",
            }}
          />

          {/* Refined Orange Decorative Orbital Lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 440"
            fill="none"
            className="pointer-events-none absolute inset-0 m-auto h-[95%] w-[95%] opacity-65"
          >
            <g className="promo-orbit-ring">
              <ellipse
                cx="220"
                cy="220"
                rx="202"
                ry="146"
                stroke="#F97316"
                strokeOpacity="0.24"
                strokeWidth="1.2"
                strokeDasharray="5 7"
                transform="rotate(-14 220 220)"
              />
              <ellipse
                cx="220"
                cy="220"
                rx="184"
                ry="172"
                stroke="#EA580C"
                strokeOpacity="0.14"
                strokeWidth="0.9"
                transform="rotate(16 220 220)"
              />
              <circle cx="48" cy="155" r="3" fill="#F97316" fillOpacity="0.45" />
              <circle cx="388" cy="275" r="2.5" fill="#EA580C" fillOpacity="0.4" />
            </g>
          </svg>

          {/* Subtle Dotted Pattern in Bottom-Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2.5 right-3 h-20 w-24 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(rgba(234, 88, 12, 0.35) 1.25px, transparent 1.25px)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* Main Student Group Visual Stage */}
          <div className="relative z-10 w-full max-w-[475px] pt-7 pb-4 sm:pt-8 sm:pb-5">
            <div
              className="promo-image-reveal relative mx-auto w-full"
              style={{
                maskImage:
                  "radial-gradient(ellipse 88% 86% at 52% 52%, #000 58%, rgba(0, 0, 0, 0.65) 78%, transparent 100%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 88% 86% at 52% 52%, #000 58%, rgba(0, 0, 0, 0.65) 78%, transparent 100%)",
              }}
            >
              <img
                src={studentGroupImg}
                alt="CCWS Academy students collaborating around a laptop"
                loading="eager"
                decoding="async"
                className="block h-auto w-full select-none object-contain mix-blend-multiply pointer-events-none"
              />
            </div>

            {/* Separate Floating Technology Badges (kept clear of student faces) */}
            {floatingBadges.map((badge) => {
              const IconComponent = badge.icon;
              return (
                <div
                  key={badge.id}
                  className={`promo-badge-reveal absolute z-20 ${badge.positionClass}`}
                >
                  <div className="promo-badge-float flex items-center gap-2 rounded-xl border border-[#F97316]/15 bg-white/95 px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-[0_10px_24px_-6px_rgba(17,17,17,0.14)] backdrop-blur-xs">
                    <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF5EB] text-[#EA580C]">
                      <IconComponent
                        size={14}
                        strokeWidth={2.1}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="whitespace-nowrap text-[11px] sm:text-xs font-semibold text-[#111111]">
                      {badge.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AcademyPromotionModal;
