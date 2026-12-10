import { useLayoutEffect, useRef, useState } from "react";
import { Check, MessageCircle } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const questions = [
  {
    number: "01",
    question: "Can a complete beginner join?",
    answer: "Yes. We start from the basics and build up.",
  },
  {
    number: "02",
    question: "Are classes online or offline?",
    answer:
      "Connect with our team to explore available class formats and batch schedules.",
  },
  {
    number: "03",
    question: "Do you provide placement help?",
    answer: "We help with resume, portfolio and interview preparation.",
  },
  {
    number: "04",
    question: "Is the demo class free?",
    answer: "Yes. Book a slot and try a live class first.",
  },
];

const AcademyFAQ = () => {
  const sectionRef = useRef(null);
  const orbitRef = useRef(null);
  const questionTileRef = useRef(null);
  const chatRef = useRef(null);
  const answersBadgeRef = useRef(null);
  const [expandedQuestion, setExpandedQuestion] = useState("01");

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return undefined;

      let floatingObserver;
      const context = gsap.context(() => {}, sectionRef);

      try {
        context.add(() => {
          const timeline = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          });

          timeline
            .from(".faq-eyebrow", {
              y: 12,
              autoAlpha: 0,
              duration: 0.7,
            })
            .from(
              ".faq-heading-line",
              { yPercent: 108, duration: 0.82, stagger: 0.13 },
              "-=0.42"
            )
            .from(
              ".faq-description",
              { y: 14, autoAlpha: 0, duration: 0.7 },
              "-=0.45"
            )
            .from(
              ".faq-illustration-reveal",
              { scale: 0.94, autoAlpha: 0, duration: 0.8 },
              "-=0.25"
            );

          if (orbitRef.current) {
            const orbitEl = orbitRef.current;
            timeline.fromTo(
              orbitEl,
              { strokeDasharray: "100", strokeDashoffset: 100 },
              {
                strokeDashoffset: 0,
                duration: 1.1,
                ease: "power2.out",
                onComplete: () => {
                  gsap.set(orbitEl, { strokeDasharray: "4 6" });
                },
              },
              "-=0.35"
            );
          }

          timeline
            .from(
              ".faq-decoration-reveal, .faq-chat-reveal, .faq-answers-reveal",
              {
                y: 8,
                scale: 0.9,
                autoAlpha: 0,
                duration: 0.58,
                stagger: 0.13,
              },
              "-=0.6"
            )
            .from(
              ".faq-item-reveal",
              { y: 18, autoAlpha: 0, duration: 0.68, stagger: 0.13 },
              "-=0.58"
            );

          const floatingTweens = [];
          if (questionTileRef.current) {
            floatingTweens.push(
              gsap.to(questionTileRef.current, {
                y: -7,
                duration: 3.6,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                paused: true,
              })
            );
          }
          if (chatRef.current) {
            floatingTweens.push(
              gsap.to(chatRef.current, {
                y: -5,
                duration: 2.8,
                delay: 0.35,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                paused: true,
              })
            );
          }
          if (answersBadgeRef.current) {
            floatingTweens.push(
              gsap.to(answersBadgeRef.current, {
                y: -4,
                duration: 3.2,
                delay: 0.7,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                paused: true,
              })
            );
          }

          if (floatingTweens.length > 0 && "IntersectionObserver" in window) {
            floatingObserver = new IntersectionObserver(
              ([entry]) => {
                floatingTweens.forEach((tween) => {
                  if (entry.isIntersecting) tween.play();
                  else tween.pause();
                });
              },
              { threshold: 0.12 }
            );
            floatingObserver.observe(sectionRef.current);
          } else {
            floatingTweens.forEach((tween) => tween.play());
          }
        });
      } catch (error) {
        floatingObserver?.disconnect();
        context.revert();
        console.error("AcademyFAQ animation initialization failed:", error);
      }

      return () => {
        floatingObserver?.disconnect();
        context.revert();
      };
    });

    return () => media.revert();
  }, []);

  const toggleQuestion = (number) => {
    setExpandedQuestion((current) => (current === number ? null : number));
  };

  return (
    <section
      ref={sectionRef}
      id="academy-faq"
      aria-labelledby="academy-faq-heading"
      className="w-full overflow-hidden bg-[#F8F7F3]"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 px-4 py-10 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-[2fr_3fr] lg:gap-[72px] lg:px-8 lg:py-[52px]">
        <div className="min-w-0">
          <div className="faq-eyebrow inline-flex items-center gap-2.5 rounded-full border border-[#004654]/15 bg-white/75 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
              HAVE QUESTIONS?
            </span>
            <span
              aria-hidden="true"
              className="ml-0.5 h-px w-6 bg-[#EA580C]/70"
            />
          </div>

          <h2
            id="academy-faq-heading"
            className="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-4xl lg:text-[42px]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="faq-heading-line block text-[#111111]">
                Frequently Asked
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span className="faq-heading-line block text-[#EA580C]">
                Questions<span className="text-[#EA580C]">.</span>
              </span>
            </span>
          </h2>

          <p className="faq-description mt-3 text-[15px] leading-[1.65] text-[#52616B] sm:text-base">
            Quick answers before you enroll.
          </p>

          <div className="faq-illustration-reveal relative mx-auto mt-3 h-[218px] w-full max-w-[360px] sm:h-[232px] lg:mx-0 lg:mt-1 lg:h-[222px]">
            <svg
              viewBox="0 0 360 250"
              role="img"
              aria-label="A question tile surrounded by helpful answer symbols"
              className="absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <filter
                  id="academy-faq-ground-shadow"
                  x="-40%"
                  y="-100%"
                  width="180%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="5" />
                </filter>
              </defs>

              <path
                d="M47 125C46 82 78 47 119 42c27-29 75-31 106-8 39-2 72 26 75 63 26 25 22 70-6 92-20 35-62 45-98 31-37 23-87 13-108-21-28-11-46-40-41-74Z"
                fill="#E4F0EF"
              />
              <ellipse
                ref={orbitRef}
                cx="181"
                cy="126"
                rx="126"
                ry="77"
                pathLength="100"
                fill="none"
                stroke="#7FA9A7"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                transform="rotate(-12 181 126)"
              />
              <ellipse
                cx="181"
                cy="216"
                rx="57"
                ry="8"
                fill="#080F20"
                opacity="0.16"
                filter="url(#academy-faq-ground-shadow)"
              />

              <g className="faq-decoration-reveal" aria-hidden="true">
                <path
                  d="M69 86h12M75 80v12"
                  stroke="#EA580C"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="278" cy="96" r="3" fill="#EA580C" />
                <circle cx="93" cy="171" r="2.5" fill="#7FA9A7" />
              </g>
              <g className="faq-decoration-reveal" aria-hidden="true">
                <path
                  d="M276 168h10M281 163v10"
                  stroke="#004654"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="253" cy="55" r="2" fill="#EA580C" />
              </g>

              <g
                ref={questionTileRef}
                transform="rotate(-8 181 122)"
                aria-hidden="true"
              >
                <rect
                  x="119"
                  y="67"
                  width="124"
                  height="112"
                  rx="25"
                  fill="#00333D"
                  transform="translate(0 9)"
                />
                <rect
                  x="119"
                  y="67"
                  width="124"
                  height="112"
                  rx="25"
                  fill="#004654"
                />
                <path
                  d="M140 85c5-5 12-8 20-8"
                  fill="none"
                  stroke="white"
                  strokeOpacity="0.16"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <text
                  x="181"
                  y="151"
                  textAnchor="middle"
                  fontSize="82"
                  fontWeight="600"
                  fill="white"
                  fontFamily="inherit"
                >
                  ?
                </text>
              </g>
            </svg>

            <div
              ref={chatRef}
              aria-hidden="true"
              className="faq-chat-reveal absolute right-[8%] top-8 flex h-11 w-11 items-center justify-center rounded-[15px] bg-[#EA580C] text-white shadow-[0_8px_18px_rgba(234,88,12,0.2)]"
            >
              <MessageCircle size={21} strokeWidth={1.8} />
            </div>

            <div
              ref={answersBadgeRef}
              aria-hidden="true"
              className="faq-answers-reveal absolute bottom-4 left-[4%] inline-flex items-center gap-2 rounded-xl border border-[#DCE7E8] bg-white px-3.5 py-2.5 text-xs font-medium text-[#004654] shadow-[0_8px_24px_rgba(8,15,32,0.08)] sm:left-[7%]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E4F0EF] text-[#004654]">
                <Check size={13} strokeWidth={2.2} />
              </span>
              Get answers
            </div>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {questions.map((item) => {
            const isExpanded = expandedQuestion === item.number;
            const triggerId = `academy-faq-trigger-${item.number}`;
            const answerId = `academy-faq-answer-${item.number}`;

            return (
              <div
                key={item.number}
                className={`faq-item-reveal overflow-hidden rounded-[15px] border transition-[transform,background-color,border-color,box-shadow] duration-300 motion-reduce:transition-none ${
                  isExpanded
                    ? "border-[#004654] bg-[#004654]"
                    : "border-[#D6E3E3] bg-white hover:-translate-y-0.5 hover:border-[#9AB9B8] motion-reduce:hover:translate-y-0"
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={answerId}
                    onClick={() => toggleQuestion(item.number)}
                    className="flex min-h-[66px] w-full items-center gap-3.5 px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#EA580C] sm:gap-4 sm:px-5"
                  >
                    <span className="shrink-0 text-xs font-semibold tracking-[0.12em] text-[#EA580C] sm:text-[13px]">
                      {item.number}
                    </span>
                    <span
                      className={`min-w-0 flex-1 text-[15px] font-semibold leading-snug transition-colors duration-300 motion-reduce:transition-none sm:text-base ${
                        isExpanded ? "text-white" : "text-[#080F20]"
                      }`}
                    >
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none ${
                        isExpanded
                          ? "border-white/25 bg-white/10 text-white"
                          : "border-[#D6E3E3] bg-[#F8FAFA] text-[#004654]"
                      }`}
                    >
                      <span className="relative block h-3.5 w-3.5">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-[1.5px] -translate-x-1/2 rounded-full bg-current transition-transform duration-300 motion-reduce:transition-none ${
                            isExpanded ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </span>
                  </button>
                </h3>

                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isExpanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    isExpanded
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div
                      className={`mx-4 border-t sm:mx-5 ${
                        isExpanded ? "border-white/20" : "border-transparent"
                      }`}
                    >
                      <p
                        className={`py-4 pl-8 pr-1 text-[14px] leading-[1.65] transition-colors duration-300 motion-reduce:transition-none sm:text-[15px] ${
                          isExpanded ? "text-[#F1F8F8]" : "text-[#52616B]"
                        }`}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademyFAQ;
