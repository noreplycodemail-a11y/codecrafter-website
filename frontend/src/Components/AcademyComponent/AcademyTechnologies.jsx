import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const row1Technologies = [
  {
    id: "html5",
    name: "HTML5",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path fill="#E34F26" d="M19 114L9 0h110l-10 114-45 13z" />
        <path fill="#EF652A" d="M64 117l36-10 9-98H64z" />
        <path
          fill="#EBEBEB"
          d="M64 51H46l-1-14h19V23H30l3 42h31zm0 37h-1l-15-4-1-11H33l2 23 29 8z"
        />
        <path
          fill="#FFF"
          d="M64 51v14h17l-2 19-15 4v14l29-8 4-43zm0-28v14h34l1-14z"
        />
      </svg>
    ),
  },
  {
    id: "css3",
    name: "CSS3",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path fill="#1572B6" d="M19 114L9 0h110l-10 114-45 13z" />
        <path fill="#33A9DC" d="M64 117l36-10 9-98H64z" />
        <path
          fill="#FFF"
          d="M64 50H46l-1-14h19V23H30l3 41h31zm0 38h-1l-15-4-1-11H33l2 23 29 8z"
        />
        <path
          fill="#EBEBEB"
          d="M64 50v14h17l-2 20-15 4v14l29-8 4-44zm0-27v13h34l1-13z"
        />
      </svg>
    ),
  },
  {
    id: "javascript",
    name: "JavaScript",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <rect width="120" height="120" x="4" y="4" rx="14" fill="#F7DF1E" />
        <path
          fill="#111827"
          d="M36 96l9-6c2 3 4 6 8 6 4 0 6-2 6-8V52h11v37c0 12-7 17-17 17-9 0-14-4-17-10zm40-1l9-6c3 4 6 7 12 7 5 0 8-2 8-6 0-4-3-5-9-8l-3-1c-9-4-15-9-15-19 0-9 7-16 18-16 8 0 13 3 17 10l-9 6c-2-4-4-5-8-5-4 0-6 2-6 5 0 4 2 5 8 8l3 1c10 4 16 9 16 19 0 11-9 17-20 17-11 0-18-5-22-13z"
        />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React.js",
    logo: (
      <svg
        viewBox="-11.5 -10.23174 23 20.46348"
        className="w-full h-full"
        aria-hidden="true"
      >
        <circle cx="0" cy="0" r="2.05" fill="#00D8FF" />
        <g stroke="#00D8FF" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    logo: (
      <svg viewBox="0 0 256 288" className="w-full h-full" aria-hidden="true">
        <path
          d="M128 0L249.2 69.9V209.9L128 279.8L6.8 209.9V69.9L128 0Z"
          fill="#339933"
        />
        <path
          d="M128 17.5L234 78.6V201.2L128 262.3L22 201.2V78.6L128 17.5Z"
          fill="#66CC33"
        />
        <path
          d="M128 65L185 98V164L128 197L71 164V98L128 65Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "expressjs",
    name: "Express.js",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <circle
          cx="64"
          cy="64"
          r="56"
          fill="#1F2937"
          stroke="#374151"
          strokeWidth="4"
        />
        <text
          x="64"
          y="76"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="42"
          fontWeight="700"
          letterSpacing="-2"
        >
          ex
        </text>
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    logo: (
      <svg viewBox="0 0 110 110" className="w-full h-full" aria-hidden="true">
        <path
          d="M54.5 3C27.5 3 29.2 14.7 29.2 14.7L29.3 26.8H55V30.5H16.6C16.6 30.5 3 28.8 3 55.7C3 82.6 15 80.9 15 80.9H22.1V68.9C22.1 68.9 21.6 54.5 36.2 54.5H62.3C62.3 54.5 74.3 54.5 74.3 42.4V14.7C74.3 14.7 75.9 3 54.5 3ZM42.1 11.2C44.7 11.2 46.9 13.4 46.9 16C46.9 18.6 44.7 20.8 42.1 20.8C39.5 20.8 37.3 18.6 37.3 16C37.3 13.4 39.5 11.2 42.1 11.2Z"
          fill="#3776AB"
        />
        <path
          d="M55.5 107C82.5 107 80.8 95.3 80.8 95.3L80.7 83.2H55V79.5H93.4C93.4 79.5 107 81.2 107 54.3C107 27.4 95 29.1 95 29.1H87.9V41.1C87.9 41.1 88.4 55.5 73.8 55.5H47.7C47.7 55.5 35.7 55.5 35.7 67.6V95.3C35.7 95.3 34.1 107 55.5 107ZM67.9 98.8C65.3 98.8 63.1 96.6 63.1 94C63.1 91.4 65.3 89.2 67.9 89.2C70.5 89.2 72.7 91.4 72.7 94C72.7 96.6 70.5 98.8 67.9 98.8Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: "php",
    name: "PHP",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <ellipse cx="64" cy="64" rx="60" ry="34" fill="#777BB4" />
        <text
          x="64"
          y="74"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="34"
          fontWeight="800"
          fontStyle="italic"
        >
          php
        </text>
      </svg>
    ),
  },
  {
    id: "laravel",
    name: "Laravel",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <g
          fill="none"
          stroke="#FF2D20"
          strokeWidth="4.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <path d="M22 30l20-11 20 11v44l24-13 20 11v25l-44 25-40-23z" />
          <path d="M22 30l20 11 20-11M42 41v44l20 12 44-25M62 74v23M62 97l-20-12" />
          <path d="M66 61l20 11 20-11" />
        </g>
      </svg>
    ),
  },
  {
    id: "java",
    name: "Java",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path
          fill="#E76F00"
          d="M57 12c7 11-11 19-4 30 3 5 11 7 11 14-8-5-17-10-16-20 1-9 10-14 9-24zm18 6c5 9-9 15-3 24 2 4 8 6 8 11-6-4-13-7-12-16 0-7 8-11 7-19z"
        />
        <path
          fill="#5382A1"
          d="M32 68h52c11 0 16 7 14 14-2 8-10 12-18 12H38c-10 0-17-6-17-15 0-6 5-11 11-11zm52 7H36v5c0 4 4 7 9 7h34c5 0 9-3 10-7 1-3-1-5-5-5zm-58 26h66c-6 9-19 15-35 15-17 0-29-6-31-15z"
        />
      </svg>
    ),
  },
  {
    id: "dotnet",
    name: ".NET",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <rect width="116" height="116" x="6" y="6" rx="18" fill="#512BD4" />
        <text
          x="64"
          y="77"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="38"
          fontWeight="800"
          letterSpacing="-1"
        >
          .NET
        </text>
      </svg>
    ),
  },
];

const row2Technologies = [
  {
    id: "mongodb",
    name: "MongoDB",
    logo: (
      <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
        <path
          d="M12 1.5s-4.5 5.5-4.5 10.5c0 3.5 2 6.5 4.5 8 2.5-1.5 4.5-4.5 4.5-8C16.5 7 12 1.5 12 1.5z"
          fill="#47A248"
        />
        <path
          d="M12 1.5v18.5c.2 0 .4-.1.6-.2 2.1-1.3 3.9-4.2 3.9-7.8C16.5 7 12 1.5 12 1.5z"
          fill="#3E8E41"
        />
        <path
          d="M12 19.8v2.7"
          stroke="#B8C4C2"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "mssql",
    name: "Microsoft SQL Server",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <ellipse cx="64" cy="28" rx="40" ry="14" fill="#CC2927" />
        <path
          fill="#A91D22"
          d="M24 28v24c0 8 18 14 40 14s40-6 40-14V28c0 8-18 14-40 14S24 36 24 28z"
        />
        <path
          fill="#CC2927"
          d="M24 56v24c0 8 18 14 40 14s40-6 40-14V56c0 8-18 14-40 14S24 64 24 56z"
        />
        <path
          fill="#8E161A"
          d="M24 84v18c0 8 18 14 40 14s40-6 40-14V84c0 8-18 14-40 14S24 92 24 84z"
        />
      </svg>
    ),
  },
  {
    id: "flutter",
    name: "Flutter",
    logo: (
      <svg viewBox="0 0 24 24" className="w-full h-full" aria-hidden="true">
        <path d="M14.314 0L2.3 12 6.643 16.343 23 0z" fill="#47C5FB" />
        <path
          d="M14.186 13.971L8.514 19.643 12.857 24l9.843-9.843-8.514-.186z"
          fill="#02569B"
        />
        <path
          d="M8.514 13.971l4.343-4.342 4.343 4.342-4.343 4.343z"
          fill="#0175C2"
        />
      </svg>
    ),
  },
  {
    id: "android",
    name: "Android",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path
          fill="#3DDC84"
          d="M92 50l10-17c1-2 0-4-2-5s-4 0-5 2L85 47C79 44 72 42 64 42s-15 2-21 5L33 30c-1-2-3-3-5-2s-3 3-2 5l10 17c-15 8-25 23-26 40h108c-1-17-11-32-26-40z"
        />
        <circle cx="44" cy="70" r="5" fill="#FFF" />
        <circle cx="84" cy="70" r="5" fill="#FFF" />
      </svg>
    ),
  },
  {
    id: "dart",
    name: "Dart",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path fill="#01579B" d="M32 32L76 12l40 40v48H68L32 64z" />
        <path fill="#40C4FF" d="M12 52l20-20 44 44-20 20H32L12 76z" />
        <path fill="#29B6F6" d="M32 32h52l32 32v36H76z" />
      </svg>
    ),
  },
  {
    id: "figma",
    name: "Figma",
    logo: (
      <svg viewBox="0 0 38 57" className="w-full h-full" aria-hidden="true">
        <path
          d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z"
          fill="#1ABCFE"
        />
        <path
          d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z"
          fill="#0ACF83"
        />
        <path
          d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z"
          fill="#FF7262"
        />
        <path
          d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z"
          fill="#F24E1E"
        />
        <path
          d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z"
          fill="#A259FF"
        />
      </svg>
    ),
  },
  {
    id: "git",
    name: "Git",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path
          fill="#F05032"
          d="M121 58L70 7c-3-3-9-3-12 0L47 18l14 14c3-1 7 0 10 2 3 3 3 7 2 10l13 13c3-1 7 0 10 2 4 4 4 10 0 14s-10 4-14 0c-3-3-3-7-2-10L68 51v32c1 1 2 1 3 2 4 4 4 10 0 14s-10 4-14 0-4-10 0-14c1-1 3-2 4-2V50c-1 0-3-1-4-2-3-3-3-7-2-10L41 24 7 58c-3 3-3 9 0 12l51 51c3 3 9 3 12 0l51-51c3-3 3-9 0-12z"
        />
      </svg>
    ),
  },
  {
    id: "github",
    name: "GitHub",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path
          fill="#181717"
          fillRule="evenodd"
          clipRule="evenodd"
          d="M64 10a54 54 0 00-17 105c3 1 4-1 4-3v-11c-15 3-18-6-18-6-3-6-6-8-6-8-5-3 0-3 0-3 6 0 9 6 9 6 5 9 14 6 17 5 1-4 2-6 4-8-12-1-25-6-25-27 0-6 2-11 6-15-1-2-3-7 0-15 0 0 5-1 15 6a52 52 0 0128 0c10-7 15-6 15-6 3 8 1 13 0 15 4 4 6 9 6 15 0 21-13 26-25 27 2 2 4 5 4 11v16c0 2 1 4 4 3A54 54 0 0064 10z"
        />
      </svg>
    ),
  },
  {
    id: "vscode",
    name: "Visual Studio Code",
    logo: (
      <svg viewBox="0 0 128 128" className="w-full h-full" aria-hidden="true">
        <path fill="#0065A9" d="M92 10L116 22v84L92 118 14 48l12-12 66 50z" />
        <path fill="#007ACC" d="M92 118L116 106V22L92 10 14 80l12 12 66-50z" />
        <path fill="#1F9CF0" d="M92 10v108l24-12V22z" />
      </svg>
    ),
  },
];

const TechItem = ({ item, tabbable = true }) => (
  <div
    tabIndex={tabbable ? 0 : undefined}
    className="group flex flex-col items-center shrink-0 cursor-default focus:outline-none"
  >
    <div className="w-11 h-11 sm:w-13 sm:h-13 lg:w-[68px] lg:h-[68px] flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
      {item.logo}
    </div>
    <span className="mt-2.5 lg:mt-3 text-[13px] sm:text-sm lg:text-[15.5px] font-medium text-[#52616B] whitespace-nowrap transition-colors duration-300 group-hover:text-[#080F20] group-focus-visible:text-[#080F20]">
      {item.name}
    </span>
  </div>
);

const MarqueeRow = ({
  label,
  headerAction,
  items,
  direction,
  isPaused,
  reducedMotion,
}) => {
  const animClass =
    direction === "rtl" ? "academy-marquee-rtl" : "academy-marquee-ltr";

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 mb-3.5 flex items-center justify-between gap-4">
        <div className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#004654]/80">
          {label}
        </div>
        {headerAction}
      </div>

      {reducedMotion ? (
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex flex-wrap items-center gap-x-10 sm:gap-x-12 lg:gap-x-16 gap-y-6 pt-1.5">
          {items.map((item) => (
            <TechItem key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div
          className={`academy-marquee-row academy-edge-mask relative w-full overflow-hidden pt-1.5 ${
            isPaused ? "academy-marquee-paused" : ""
          }`}
        >
          <div className={`academy-marquee-track flex w-max ${animClass}`}>
            {/* Primary track */}
            <div className="flex items-center gap-10 sm:gap-12 lg:gap-16 pr-10 sm:pr-12 lg:pr-16 shrink-0">
              {items.map((item) => (
                <TechItem key={`primary-${item.id}`} item={item} />
              ))}
            </div>

            {/* Duplicated decorative track hidden from screen readers */}
            <div
              aria-hidden="true"
              className="flex items-center gap-10 sm:gap-12 lg:gap-16 pr-10 sm:pr-12 lg:pr-16 shrink-0"
            >
              {items.map((item) => (
                <TechItem
                  key={`clone-${item.id}`}
                  item={item}
                  tabbable={false}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AcademyTechnologies = () => {
  const sectionRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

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
              start: "top 84%",
              once: true,
            },
          });

          tl.from(".tech-eyebrow", {
            y: 12,
            opacity: 0,
            duration: 0.45,
          })
            .from(
              ".tech-heading-line",
              {
                yPercent: 108,
                duration: 0.75,
                stagger: 0.1,
              },
              "-=0.2"
            )
            .from(
              ".tech-brush",
              {
                scaleX: 0,
                transformOrigin: "left center",
                opacity: 0,
                duration: 0.5,
              },
              "-=0.35"
            )
            .from(
              ".tech-description",
              {
                y: 14,
                opacity: 0,
                duration: 0.5,
              },
              "-=0.4"
            )
            .from(
              ".tech-showcase",
              {
                y: 20,
                opacity: 0,
                duration: 0.6,
              },
              "-=0.3"
            )
            .from(
              ".tech-tagline",
              {
                opacity: 0,
                y: 8,
                duration: 0.45,
              },
              "-=0.25"
            );
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyTechnologies animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="academy-technologies"
      aria-label="The Technology Ecosystem"
      className="relative w-full bg-[#FFFFFF] overflow-hidden"
    >
      <style>{`
        @keyframes academyMarqueeRTL {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes academyMarqueeLTR {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }
        .academy-marquee-rtl {
          animation: academyMarqueeRTL 38s linear infinite;
          will-change: transform;
        }
        .academy-marquee-ltr {
          animation: academyMarqueeLTR 40s linear infinite;
          will-change: transform;
        }
        .academy-marquee-row:hover .academy-marquee-track,
        .academy-marquee-row:focus-within .academy-marquee-track,
        .academy-marquee-paused .academy-marquee-track {
          animation-play-state: paused;
        }
        .academy-edge-mask {
          -webkit-mask-image: linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%);
          mask-image: linear-gradient(to right, transparent 0, #000 24px, #000 calc(100% - 24px), transparent 100%);
        }
      `}</style>

      <div className="pt-8 sm:pt-9 lg:pt-9 pb-5 sm:pb-6">
        {/* Two-Column Editorial Heading Area */}
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 xl:gap-12 items-center">
          {/* Left: Eyebrow + Heading + Tapered Orange Brush Stroke */}
          <div className="lg:col-span-7">
            <div className="tech-eyebrow mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
              <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
                THE TECHNOLOGY ECOSYSTEM
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[46px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111]">
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="tech-heading-line block">Learn the Tools.</span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <span className="tech-heading-line block text-[#EA580C]">
                  Build What&apos;s Next
                  <span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </h2>

            {/* Tapered Orange SVG Brush Stroke */}
            <svg
              viewBox="0 0 180 12"
              fill="none"
              aria-hidden="true"
              className="tech-brush mt-1.5 h-auto w-[145px] sm:w-[170px]"
            >
              <path
                d="M2 7.5 C46 2.5, 115 2, 176 5.5 C120 5, 48 6.5, 4 9.5 Z"
                fill="#EA580C"
              />
            </svg>
          </div>

          {/* Right: Description Vertically Aligned with Heading */}
          <p className="tech-description lg:col-span-5 text-[15px] sm:text-base leading-[1.7] text-[#52616B]">
            From programming fundamentals to modern frameworks, explore the
            technologies that bring ideas to life and power real-world digital
            solutions.
          </p>
        </div>
      </div>

      {/* Full-Width Borderless Technology Marquee */}
      <div className="tech-showcase relative w-full bg-transparent py-1 sm:py-2">
        {/* Row 1: Right to Left */}
        <MarqueeRow
          label="01 / LANGUAGES & FRAMEWORKS"
          headerAction={
            !prefersReducedMotion ? (
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={
                  isPaused
                    ? "Resume technology marquee animation"
                    : "Pause technology marquee animation"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7E8] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#004654] hover:border-[#004654]/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654]"
              >
                {isPaused ? (
                  <>
                    <Play size={11} strokeWidth={2.4} />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause size={11} strokeWidth={2.4} />
                    <span>Pause</span>
                  </>
                )}
              </button>
            ) : null
          }
          items={row1Technologies}
          direction="rtl"
          isPaused={isPaused}
          reducedMotion={prefersReducedMotion}
        />

        {/* Thin Horizontal Divider aligned with Navbar width */}
        <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 my-5 sm:my-6">
          <div className="h-px w-full bg-[#DCE7E8]" />
        </div>

        {/* Row 2: Left to Right */}
        <MarqueeRow
          label="02 / DATABASES, MOBILE & TOOLS"
          items={row2Technologies}
          direction="ltr"
          isPaused={isPaused}
          reducedMotion={prefersReducedMotion}
        />
      </div>

      {/* Minimal Centered Bottom Tagline with Flanking Dividers */}
      <div className="tech-tagline mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 pb-8 sm:pb-9 lg:pb-9 flex items-center gap-4 sm:gap-6">
        <span className="h-px flex-1 bg-[#DCE7E8]" aria-hidden="true" />
        <p className="text-xs sm:text-[13px] font-medium tracking-[0.14em] uppercase text-[#004654]/80 whitespace-nowrap">
          Learn. Practice. Build. Innovate.
        </p>
        <span className="h-px flex-1 bg-[#DCE7E8]" aria-hidden="true" />
      </div>
    </section>
  );
};

export default AcademyTechnologies;
