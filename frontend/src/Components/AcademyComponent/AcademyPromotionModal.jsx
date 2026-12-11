import { useCallback, useEffect, useId, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Binary,
  Code2,
  Compass,
  FolderGit2,
  GraduationCap,
  Layers,
  Terminal,
  X,
} from "lucide-react";

import academyLogo from "../../assets/images/Logo-01.png";
import classroomTrainingImg from "../../assets/images/image (13).webp";

const benefits = [
  {
    label: "Industry-Led Training",
    icon: GraduationCap,
  },
  {
    label: "Live Projects",
    icon: Layers,
  },
  {
    label: "Career Guidance",
    icon: Compass,
  },
];

const floatingBadges = [
  {
    id: "web-development",
    label: "Web Development",
    icon: Code2,
    positionClass: "top-0 left-1.5 sm:top-0.5 sm:left-2.5",
  },
  {
    id: "dsa",
    label: "DSA",
    icon: Binary,
    positionClass: "top-0 right-1.5 sm:top-0.5 sm:right-2.5",
  },
  {
    id: "python",
    label: "Python",
    icon: Terminal,
    positionClass: "bottom-0 left-1.5 sm:bottom-0.5 sm:left-2.5",
  },
  {
    id: "real-projects",
    label: "Real Projects",
    icon: FolderGit2,
    positionClass: "bottom-0 right-1.5 sm:bottom-0.5 sm:right-2.5",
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
          const badgeFloats = gsap.utils.toArray(
            ".promo-badge-float",
            modalRef.current
          );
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

  // Hide Tawk.to widget and automatic greeting while modal is open, then restore on close
  useEffect(() => {
    if (!isOpen || typeof window === "undefined") return undefined;

    let isActive = true;
    let didHideViaApi = false;

    document.documentElement.dataset.academyPromoOpen = "true";

    const tryHideTawk = () => {
      if (!isActive) return false;
      try {
        if (typeof window.Tawk_API?.hideWidget === "function") {
          window.Tawk_API.hideWidget();
          didHideViaApi = true;
          return true;
        }
      } catch {
        // Ignore third-party widget API errors
      }
      return false;
    };

    tryHideTawk();

    let previousOnLoad;
    let wrappedOnLoad;

    if (window.Tawk_API && typeof window.Tawk_API === "object") {
      previousOnLoad = window.Tawk_API.onLoad;
      wrappedOnLoad = () => {
        if (typeof previousOnLoad === "function") {
          try {
            previousOnLoad();
          } catch {
            // Ignore existing handler error
          }
        }
        tryHideTawk();
      };
      window.Tawk_API.onLoad = wrappedOnLoad;
    }

    const pollInterval = window.setInterval(() => {
      if (tryHideTawk()) {
        window.clearInterval(pollInterval);
      }
    }, 150);

    return () => {
      isActive = false;
      window.clearInterval(pollInterval);
      delete document.documentElement.dataset.academyPromoOpen;

      if (window.Tawk_API && window.Tawk_API.onLoad === wrappedOnLoad) {
        window.Tawk_API.onLoad = previousOnLoad;
      }

      if (didHideViaApi || typeof window.Tawk_API?.showWidget === "function") {
        try {
          window.Tawk_API?.showWidget?.();
        } catch {
          // Ignore third-party widget API errors
        }
      }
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
      className="fixed inset-0 z-[2147483000] flex items-center justify-center bg-[#111111]/65 backdrop-blur-[6px] p-3 sm:p-5"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleRequestClose();
      }}
    >
      <style>{`
        html[data-academy-promo-open="true"] iframe[src*="tawk.to"],
        html[data-academy-promo-open="true"] iframe[title="chat widget"],
        html[data-academy-promo-open="true"] iframe[title*="tawk" i],
        html[data-academy-promo-open="true"] [id^="tawk-"],
        html[data-academy-promo-open="true"] [class^="tawk-"],
        html[data-academy-promo-open="true"] body > div.widget-visible:has(iframe[title*="chat" i]),
        html[data-academy-promo-open="true"] body > div:has(> iframe[title="chat widget"]),
        html[data-academy-promo-open="true"] body > div:has(> iframe[src*="tawk.to"]) {
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `}</style>

      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
className="relative
w-[94vw]
sm:w-[90vw]
lg:w-[85vw]
2xl:w-[76vw]
max-w-[1400px]
h-auto
max-h-[92dvh]
sm:max-h-[90dvh]
lg:max-h-[88dvh]
2xl:max-h-[86dvh]
overflow-y-auto
overflow-x-hidden
rounded-[24px]
bg-[#111111]
shadow-[0_28px_70px_-15px_rgba(0,0,0,0.55)]
flex flex-col lg:flex-row"      >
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

        {/* Left Panel (~55%): Matte Black & Charcoal Editorial Content */}
        <div className="relative md:w-[55%] shrink-0 bg-gradient-to-br from-[#111111] via-[#161616] to-[#1C1C1C] text-white px-5 py-6 sm:px-8 sm:py-7 lg:pl-9 lg:pr-11 lg:py-7 flex flex-col justify-center overflow-hidden">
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

          <div className="relative z-10 flex flex-col md:pr-4">
            {/* 1. Eyebrow Heading */}
            <p className="promo-stagger pr-10 md:pr-0 text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
              INTRODUCING THE FUTURE OF TECH LEARNING
            </p>

            {/* 2. Prominent CCWS Academy White Logo */}
            <div className="promo-stagger mt-3 pr-10 md:pr-0">
              <img
                src={academyLogo}
                alt="CCWS Academy"
                className="h-11 sm:h-12 lg:h-[52px] w-auto object-contain object-left"
              />
            </div>

            {/* 3. Main Headline */}
            <h2
              id={titleId}
              className="promo-stagger mt-3.5 text-[24px] sm:text-[28px] lg:text-[31px] font-bold leading-[1.16] tracking-[-0.025em]"
            >
              <span className="block text-white">Don&apos;t Just Learn Code.</span>
              <span className="block text-[#F97316]">Build Your Future.</span>
            </h2>

            {/* 4. Description */}
            <p
              id={descriptionId}
              className="promo-stagger mt-3 max-w-[505px] text-[13px] sm:text-[13.5px] leading-[1.7] text-white/75"
            >
              Turn your passion for technology into real-world skills. Learn from
              industry professionals, build live projects, and gain the practical
              experience you need to launch your career in tech.
            </p>

            {/* 5. Our Learning Approach & Three Benefits */}
            <div className="promo-stagger mt-[22px] sm:mt-6">
              <p className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F97316]">
                OUR LEARNING APPROACH
              </p>

              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {benefits.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex h-full items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 transition-colors duration-200 hover:border-[#F97316]/35"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/12 text-[#F97316]">
                        <IconComponent
                          size={14}
                          strokeWidth={2.1}
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[11.5px] font-medium leading-tight text-white/95">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6. Credibility Section */}
            <div className="promo-stagger mt-4 sm:mt-[18px] border-t border-white/10 pt-3.5">
              <p className="text-[10px] sm:text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F97316]">
                BACKED BY CODE CRAFTER WEB SOLUTIONS
              </p>
              <p className="mt-1.5 text-[12px] sm:text-[12.5px] leading-[1.55] text-white/65">
                Learn from a team building real-world technology solutions and
                digital products.
              </p>
            </div>

            {/* 7. CTA Buttons */}
            <div className="promo-cta-group mt-5 flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleExploreAcademy}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(249,115,22,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EA580C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316]"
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
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#111111] transition-all duration-300 hover:bg-[#FFF5EB] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

            {/* 8. Bottom Tagline */}
            <div className="promo-stagger mt-4 sm:mt-[18px] border-t border-white/10 pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                LEARN<span className="text-[#F97316]">.</span> BUILD
                <span className="text-[#F97316]">.</span> GROW
                <span className="text-[#F97316]">.</span>
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel (~45%): Warm Cream Visual Stage with Classroom Image, Orbital Rings & Floating Badges */}
        <div className="relative md:w-[45%] bg-[#FFF5EB] px-4 py-6 sm:px-6 sm:py-7 md:pl-5 md:pr-4 md:pt-12 md:pb-6 lg:pl-5 lg:pr-4 lg:pt-12 lg:pb-7 flex items-center justify-center overflow-hidden">
          {/* Enhanced Soft Orange Radial Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 m-auto h-[94%] w-[94%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(249, 115, 22, 0.24) 0%, rgba(234, 88, 12, 0.1) 48%, rgba(255, 245, 235, 0) 76%)",
            }}
          />

          {/* Larger, More Visible Orange Decorative Orbital Rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 480 480"
            fill="none"
            className="pointer-events-none absolute inset-0 m-auto h-[112%] w-[112%] sm:h-[114%] sm:w-[114%]"
          >
            <g className="promo-orbit-ring">
              <ellipse
                cx="240"
                cy="240"
                rx="224"
                ry="178"
                stroke="#F97316"
                strokeOpacity="0.46"
                strokeWidth="1.5"
                strokeDasharray="5 7"
                transform="rotate(-14 240 240)"
              />
              <ellipse
                cx="240"
                cy="240"
                rx="206"
                ry="194"
                stroke="#F97316"
                strokeOpacity="0.3"
                strokeWidth="1.5"
                transform="rotate(16 240 240)"
              />
              <circle cx="42" cy="168" r="3.5" fill="#F97316" fillOpacity="0.6" />
              <circle
                cx="432"
                cy="304"
                r="3"
                fill="#EA580C"
                fillOpacity="0.5"
              />
            </g>
          </svg>

          {/* Main Classroom Visual Stage with Corner Floating Badges */}
          <div className="relative z-10 w-full py-5 sm:py-6">
            <div className="promo-image-reveal overflow-hidden rounded-[20px] border border-[#F97316]/25 bg-[#161616]/5 shadow-[0_22px_50px_-14px_rgba(17,17,17,0.24)]">
              <img
                src={classroomTrainingImg}
                alt="Students collaborating with a mentor on live coding projects in the CCWS Academy classroom"
                width={1600}
                height={1073}
                loading="eager"
                decoding="async"
                className="block h-auto w-full lg:h-[330px] min-[1160px]:h-[360px] select-none object-cover object-[84%_center] pointer-events-none"
              />
            </div>

            {/* Four Floating Technology Badges Around Image Corners */}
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
