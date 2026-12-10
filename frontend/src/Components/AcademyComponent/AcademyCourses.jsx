import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  Code2,
  Database,
  GraduationCap,
  Layers,
  Monitor,
  PenTool,
  Smartphone,
  Terminal,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import fullStackImg from "../../assets/images/full-stack-img.webp";
import frontendImg from "../../assets/images/frontend-img.webp";
import backendImg from "../../assets/images/backend-img.webp";
import mobileAppImg from "../../assets/images/mobile-app.webp";
import uiUxImg from "../../assets/images/ui-ux.webp";
import apprenticeshipImg from "../../assets/images/apperentship.webp";

gsap.registerPlugin(ScrollTrigger);

const courseCategories = [
  {
    id: "full-stack",
    slug: "full-stack",
    route: "/academy/courses/full-stack",
    number: "01",
    title: "Full Stack Development",
    description:
      "Master frontend and backend technologies to build complete web applications.",
    courses: [
      "MERN Full Stack",
      "Python Full Stack",
      "PHP Laravel Full Stack",
      "Java Full Stack",
      ".NET Full Stack",
    ],
    icon: Layers,
    image: fullStackImg,
    imageAlt: "Full stack development architecture illustration",
  },
  {
    id: "frontend",
    slug: "frontend",
    route: "/academy/courses/frontend",
    number: "02",
    title: "Frontend Development",
    description:
      "Build responsive, interactive, and visually engaging web experiences using modern frontend technologies.",
    courses: ["HTML5 & CSS5", "Advanced JavaScript", "React.js"],
    icon: Monitor,
    image: frontendImg,
    imageAlt: "Modern frontend web interfaces illustration",
  },
  {
    id: "backend",
    slug: "backend",
    route: "/academy/courses/backend",
    number: "03",
    title: "Backend & Database",
    description:
      "Explore server-side programming, API development, and modern database management.",
    courses: [
      "Node.js & Express.js",
      "REST API Development",
      "MongoDB",
      "MSSQL",
    ],
    icon: Database,
    image: backendImg,
    imageAlt: "Backend servers and database systems illustration",
  },
  {
    id: "mobile-app",
    slug: "mobile-app",
    route: "/academy/courses/mobile-app",
    number: "04",
    title: "Mobile App Development",
    description:
      "Develop modern mobile applications using industry-relevant tools and technologies.",
    courses: ["Flutter", "Android Development"],
    icon: Smartphone,
    image: mobileAppImg,
    imageAlt: "Mobile app development illustration",
  },
  {
    id: "ui-ux",
    slug: "ui-ux",
    route: "/academy/courses/ui-ux",
    number: "05",
    title: "UI/UX & Web Design",
    description:
      "Create intuitive, accessible, and visually engaging digital experiences.",
    courses: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Responsive Web Design",
    ],
    icon: PenTool,
    image: uiUxImg,
    imageAlt: "UI/UX design and wireframing screens illustration",
  },
  {
    id: "apprenticeship",
    slug: "apprenticeship",
    route: "/academy/courses/apprenticeship",
    number: "06",
    title: "Apprenticeship Programs",
    description:
      "Explore practical, project-oriented learning opportunities in full-stack software development.",
    courses: [
      "FullStack MERN Apprenticeship",
      "FullStack .NET MVC Apprenticeship",
    ],
    icon: GraduationCap,
    image: apprenticeshipImg,
    imageAlt: "Project-oriented software apprenticeship illustration",
  },
];

const courseCards = [
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    icon: Layers,
    duration: "6 Months",
    level: "To be confirmed",
    topics: ["Frontend", "Backend", "Databases"],
    categoryId: "full-stack",
    enquiryCourse: "Full Stack Development",
  },
  {
    id: "web-development",
    title: "Web Development",
    icon: Code2,
    duration: "45 Days",
    level: "To be confirmed",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    categoryId: "frontend",
    enquiryCourse: "Web Development",
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    icon: Smartphone,
    duration: "6 Months",
    level: "To be confirmed",
    topics: ["Android", "Cross-platform", "Mobile UI", "APIs"],
    categoryId: "mobile-app",
    enquiryCourse: "Mobile App Development",
  },
  {
    id: "mern-stack-development",
    title: "MERN Stack Development",
    icon: Database,
    duration: "6 Months",
    level: "To be confirmed",
    topics: ["MongoDB", "Express.js", "React", "Node.js"],
    categoryId: "full-stack",
    enquiryCourse: "MERN Stack Development",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    icon: PenTool,
    duration: "45 Days",
    level: "To be confirmed",
    topics: ["User Research", "Wireframing", "Prototyping", "Visual Design"],
    categoryId: "ui-ux",
    enquiryCourse: "UI/UX Design",
  },
  {
    id: "internship-program",
    title: "Internship Program",
    icon: GraduationCap,
    duration: "45 Days",
    level: "To be confirmed",
    topics: ["Live Projects", "Team Workflow", "Mentorship", "Code Reviews"],
    categoryId: "apprenticeship",
    enquiryCourse: "Internship Program",
  },
  {
    id: "python-programming",
    title: "Python Programming",
    icon: Terminal,
    duration: "45 Days",
    level: "To be confirmed",
    topics: ["Python basics", "Automation", "APIs", "Simple data work"],
    enquiryCourse: "",
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    icon: Binary,
    duration: "45 Days",
    level: "To be confirmed",
    topics: ["Problem solving", "Interview preparation"],
    enquiryCourse: "",
  },
];

const getVisibleCount = () => {
  if (typeof window === "undefined") return 4;
  if (window.innerWidth >= 1280) return 4;
  if (window.innerWidth >= 768) return 2;
  return 1;
};

const getPrefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const AcademyCourses = ({ onSelectCourseCategory, onEnquireClick }) => {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const visibleCountRef = useRef(getVisibleCount());
  const trackOffsetRef = useRef(getVisibleCount());
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef(null);
  const animationFrameRef = useRef(null);
  const transitionFallbackTimerRef = useRef(null);

  const [initialVisibleCount] = useState(getVisibleCount);
  const [visibleCount, setVisibleCount] = useState(getVisibleCount);
  const [activeIndex, setActiveIndex] = useState(0);
  const [trackOffset, setTrackOffset] = useState(getVisibleCount);
  const [isTeleporting, setIsTeleporting] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInView, setIsInView] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window)
  );
  const [isDocumentHidden, setIsDocumentHidden] = useState(() =>
    typeof document !== "undefined" ? document.hidden : false
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    getPrefersReducedMotion
  );

  const baseTrackOffset = visibleCount;
  const totalTrackItems = courseCards.length + visibleCount * 2;
  const trackItems = Array.from({ length: totalTrackItems }, (_, slot) => {
    const courseIndex =
      (slot - visibleCount + courseCards.length) % courseCards.length;
    const isPrimary =
      slot >= visibleCount && slot < visibleCount + courseCards.length;
    const isVisible = slot >= trackOffset && slot < trackOffset + visibleCount;
    const isInitialVisible =
      slot >= visibleCount && slot < visibleCount + initialVisibleCount;

    return {
      course: courseCards[courseIndex],
      courseIndex,
      slot,
      isPrimary,
      isVisible,
      isInitialVisible,
    };
  });

  const clearPendingTimers = useCallback(() => {
    if (animationFrameRef.current !== null) {
      window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    if (transitionFallbackTimerRef.current !== null) {
      window.clearTimeout(transitionFallbackTimerRef.current);
      transitionFallbackTimerRef.current = null;
    }
  }, []);

  const finalizeTransition = useCallback(
    (currentTrackOffset, currentBaseOffset) => {
      clearPendingTimers();

      let normalizedOffset = currentTrackOffset;
      if (currentTrackOffset >= currentBaseOffset + courseCards.length) {
        normalizedOffset = currentTrackOffset - courseCards.length;
      } else if (currentTrackOffset < currentBaseOffset) {
        normalizedOffset = currentTrackOffset + courseCards.length;
      }

      if (normalizedOffset !== currentTrackOffset) {
        setIsTeleporting(true);
        trackOffsetRef.current = normalizedOffset;
        setTrackOffset(normalizedOffset);
        animationFrameRef.current = window.requestAnimationFrame(() => {
          animationFrameRef.current = null;
          setIsTeleporting(false);
          setIsAnimating(false);
          isAnimatingRef.current = false;
        });
        return;
      }

      setIsAnimating(false);
      isAnimatingRef.current = false;
    },
    [clearPendingTimers]
  );

  useEffect(() => {
    const updateLayout = () => {
      const nextCount = getVisibleCount();
      if (nextCount === visibleCountRef.current) return;

      clearPendingTimers();
      visibleCountRef.current = nextCount;
      setVisibleCount(nextCount);
      isAnimatingRef.current = false;
      setIsAnimating(false);
      setIsTeleporting(true);

      const nextOffset = nextCount + activeIndexRef.current;
      trackOffsetRef.current = nextOffset;
      setTrackOffset(nextOffset);

      animationFrameRef.current = window.requestAnimationFrame(() => {
        animationFrameRef.current = null;
        setIsTeleporting(false);
      });
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        clearPendingTimers();
        isAnimatingRef.current = false;
        setIsAnimating(false);
        setIsTeleporting(true);
        const normalizedOffset =
          visibleCountRef.current + activeIndexRef.current;
        trackOffsetRef.current = normalizedOffset;
        setTrackOffset(normalizedOffset);
        animationFrameRef.current = window.requestAnimationFrame(() => {
          animationFrameRef.current = null;
          setIsTeleporting(false);
        });
      }
    };

    const handleVisibilityChange = () => {
      setIsDocumentHidden(document.hidden);
    };

    const sliderElement = sliderRef.current;
    let observer;

    if (sliderElement && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => setIsInView(entry.isIntersecting),
        { threshold: 0.15 }
      );
      observer.observe(sliderElement);
    }

    window.addEventListener("resize", updateLayout);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", updateLayout);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  const moveCourses = useCallback(
    (distance) => {
      if (isAnimatingRef.current || distance === 0) return;

      const currentIndex = activeIndexRef.current;
      const nextIndex =
        (currentIndex + distance + courseCards.length) % courseCards.length;
      const baseOffset = visibleCountRef.current;

      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);

      if (prefersReducedMotion) {
        const nextOffset = baseOffset + nextIndex;
        trackOffsetRef.current = nextOffset;
        setTrackOffset(nextOffset);
        return;
      }

      isAnimatingRef.current = true;
      setIsAnimating(true);
      const nextOffset = baseOffset + currentIndex + distance;
      trackOffsetRef.current = nextOffset;
      setTrackOffset(nextOffset);

      if (transitionFallbackTimerRef.current !== null) {
        window.clearTimeout(transitionFallbackTimerRef.current);
      }
      transitionFallbackTimerRef.current = window.setTimeout(() => {
        transitionFallbackTimerRef.current = null;
        if (isAnimatingRef.current) {
          finalizeTransition(trackOffsetRef.current, visibleCountRef.current);
        }
      }, 700);
    },
    [finalizeTransition, prefersReducedMotion]
  );

  useEffect(() => {
    if (
      !isInView ||
      isHovered ||
      isFocused ||
      isDocumentHidden ||
      prefersReducedMotion
    ) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      moveCourses(1);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [
    activeIndex,
    isDocumentHidden,
    isFocused,
    isHovered,
    isInView,
    moveCourses,
    prefersReducedMotion,
  ]);

  const handleTrackTransitionEnd = (event) => {
    if (
      !isAnimating ||
      event.target !== trackRef.current ||
      event.propertyName !== "transform" ||
      !isAnimatingRef.current
    ) {
      return;
    }

    finalizeTransition(trackOffset, baseTrackOffset);
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;

    const touchEndX = event.changedTouches[0]?.clientX;
    if (typeof touchEndX !== "number") {
      touchStartXRef.current = null;
      return;
    }

    const distance = touchEndX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(distance) < 40) return;
    moveCourses(distance < 0 ? 1 : -1);
  };

  const handleSliderKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCourses(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCourses(-1);
    }
  };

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
              start: "top 80%",
              once: true,
            },
          });

          tl.fromTo(
            ".courses-eyebrow",
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.5 },
            0
          )
            .fromTo(
              ".courses-heading-reveal",
              { yPercent: 108 },
              { yPercent: 0, duration: 0.85 },
              0.12
            )
            .fromTo(
              ".courses-subtitle",
              { y: 16, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.6 },
              0.28
            )
            .fromTo(
              ".course-card-reveal",
              { autoAlpha: 0, y: 40, scale: 0.96 },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.16,
                transformOrigin: "center bottom",
              },
              0.32
            )
            .fromTo(
              ".course-topic-tag",
              { autoAlpha: 0, y: 8 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.03,
                ease: "power2.out",
              },
              0.64
            )
            .fromTo(
              ".course-card-divider",
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.6,
                stagger: 0.12,
                transformOrigin: "left center",
              },
              0.68
            )
            .fromTo(
              ".courses-controls",
              { y: 12, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, duration: 0.55 },
              0.72
            );
        });
      } catch (error) {
        ctx.revert();
        console.error("AcademyCourses animation initialization failed:", error);
      }

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  const handleCourseEnquiry = (course) => {
    const existingCategory = course.categoryId
      ? courseCategories.find((category) => category.id === course.categoryId)
      : null;

    onSelectCourseCategory?.(existingCategory || course.enquiryCourse);

    if (onEnquireClick) {
      onEnquireClick(course.enquiryCourse);
      return;
    }

    const enquirySection = document.getElementById("academy-enquiry");
    if (enquirySection) {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      enquirySection.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="academy-courses"
      aria-label="Our Development Courses"
      className="relative w-full scroll-mt-[84px] lg:scroll-mt-[88px] overflow-hidden bg-[#F8F7F3]"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-9">
          <div className="courses-eyebrow inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
              EXPLORE OUR COURSES
            </span>
          </div>

          <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#111111] sm:text-4xl lg:text-[42px]">
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <span className="courses-heading-reveal block">
                Find Your Path.{" "}
                <span className="text-[#EA580C]">
                  Build Your Future<span className="text-[#EA580C]">.</span>
                </span>
              </span>
            </span>
          </h2>

          <p className="courses-subtitle mt-3 text-[15px] leading-[1.6] text-[#52616B] sm:text-base">
            Discover the right learning path and develop practical skills for
            the world of technology.
          </p>
        </div>

        <div
          ref={sliderRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsFocused(false);
            }
          }}
        >
          <div
            role="region"
            aria-label="Available courses"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={handleSliderKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartXRef.current = null;
            }}
            className="-mx-2 -my-5 overflow-hidden py-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#004654] md:-mx-2.5"
          >
            <div
              ref={trackRef}
              onTransitionEnd={handleTrackTransitionEnd}
              className={`flex items-stretch ${
                isTeleporting
                  ? "transition-none"
                  : "transition-transform duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              }`}
              style={{
                width: `${(totalTrackItems / visibleCount) * 100}%`,
                transform: `translate3d(-${(trackOffset / totalTrackItems) * 100}%, 0, 0)`,
              }}
            >
              {trackItems.map(
                ({
                  course,
                  courseIndex,
                  slot,
                  isPrimary,
                  isVisible,
                  isInitialVisible,
                }) => {
                  const IconComponent = course.icon;

                  return (
                    <div
                      key={`${course.id}-slot-${slot}`}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={`Course ${courseIndex + 1} of ${courseCards.length}: ${course.title}`}
                      aria-hidden={!isVisible}
                      className={`flex shrink-0 px-2 md:px-2.5 ${
                        isInitialVisible ? "course-card-reveal" : ""
                      }`}
                      style={{ flexBasis: `${100 / totalTrackItems}%` }}
                    >
                      <article
                        aria-labelledby={
                          isPrimary ? `course-title-${course.id}` : undefined
                        }
                        className="group relative flex h-full min-h-[370px] w-full flex-col overflow-hidden rounded-2xl border border-[#DCE7E8] bg-white p-5 shadow-[0_6px_22px_rgba(8,15,32,0.045)] transition-[transform,border-color,box-shadow] duration-[400ms] ease-out hover:-translate-y-[7px] hover:border-[#004654] hover:shadow-[0_18px_38px_-10px_rgba(0,70,84,0.16)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6"
                      >
                        {/* Top Left-to-Right Orange Accent Line */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[#EA580C] transition-transform duration-[400ms] ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                        />

                        <div>
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F0EF] text-[#004654] transition-[background-color,color,transform] duration-[400ms] ease-out group-hover:scale-[1.08] group-hover:rotate-[5deg] group-hover:bg-[#004654] group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
                            <IconComponent size={24} strokeWidth={1.8} />
                          </span>
                        </div>

                        <h3
                          id={isPrimary ? `course-title-${course.id}` : undefined}
                          className="mt-5 text-xl font-semibold leading-snug tracking-tight text-[#080F20]"
                        >
                          {course.title}
                        </h3>

                        <div className="mt-5">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#52616B]">
                            Key topics
                          </p>
                          <ul className="mt-2.5 flex flex-wrap gap-2">
                            {course.topics.map((topic) => (
                              <li
                                key={topic}
                                className={`rounded-full bg-[#E4F0EF]/75 px-2.5 py-1.5 text-xs font-medium text-[#004654] ${
                                  isInitialVisible ? "course-topic-tag" : ""
                                }`}
                              >
                                {topic}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="relative mt-auto pt-4">
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#DCE7E8] ${
                              isInitialVisible ? "course-card-divider" : ""
                            }`}
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52616B]">
                                Duration
                              </p>
                              <p className="mt-1 text-xs font-medium text-[#080F20]">
                                {course.duration}
                              </p>
                            </div>
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52616B]">
                                Level
                              </p>
                              <p className="mt-1 text-xs font-medium text-[#080F20]">
                                {course.level}
                              </p>
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          tabIndex={isVisible ? undefined : -1}
                          onClick={() => handleCourseEnquiry(course)}
                          className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl bg-[#C2410C] px-4 text-sm font-semibold text-white transition-colors duration-[380ms] ease-out group-hover:bg-[#9A3412] hover:bg-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] motion-reduce:transition-none"
                        >
                          <span>Know More</span>
                          <ArrowRight
                            size={17}
                            className="transition-transform duration-[380ms] ease-out group-hover:translate-x-[5px] motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                          />
                        </button>
                      </article>
                    </div>
                  );
                }
              )}
            </div>
          </div>

          {/* Minimal Slider Controls & Thin Animated Progress Indicator */}
          <div className="courses-controls mt-6 flex items-center justify-center gap-3 sm:mt-7 sm:gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => moveCourses(-1)}
                aria-label="Previous course"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#B8CFCE] bg-white text-[#004654] transition-colors duration-300 hover:border-[#004654] hover:bg-[#E4F0EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => moveCourses(1)}
                aria-label="Next course"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#004654] bg-[#004654] text-white transition-colors duration-300 hover:border-[#00333D] hover:bg-[#00333D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C]"
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>

            <div
              role="progressbar"
              aria-label="Course slider progress"
              aria-valuemin={1}
              aria-valuemax={courseCards.length}
              aria-valuenow={activeIndex + 1}
              className="h-[3px] w-28 overflow-hidden rounded-full bg-[#DCE7E8] sm:w-40"
            >
              <span
                aria-hidden="true"
                className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-[#004654] to-[#EA580C] transition-transform duration-500 ease-out motion-reduce:transition-none"
                style={{
                  transform: `scaleX(${(activeIndex + 1) / courseCards.length})`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyCourses;
