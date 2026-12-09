import { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Database,
  GraduationCap,
  Layers,
  Minus,
  Monitor,
  PenTool,
  Plus,
  Smartphone,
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

const AcademyCourses = ({ onSelectCourseCategory }) => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        });

        tl.from(".courses-header-reveal", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
        }).from(
          ".courses-panels-reveal",
          {
            y: 22,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.25"
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => media.revert();
  }, []);

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + courseCategories.length) % courseCategories.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % courseCategories.length);
  };

  const handleExploreCourses = (category) => {
    try {
      window.sessionStorage.setItem("academySelectedCategory", category.title);
      window.sessionStorage.setItem("academySelectedSlug", category.slug);
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }

    window.dispatchEvent(
      new CustomEvent("academy:select-category", {
        detail: {
          id: category.id,
          slug: category.slug,
          route: category.route,
          category: category.title,
        },
      })
    );

    if (onSelectCourseCategory) {
      onSelectCourseCategory(category);
    }

    // Scroll to #academy-enquiry only once the enquiry section exists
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

  const activeCategory = courseCategories[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="academy-courses"
      aria-label="Our Development Courses"
      className="relative w-full scroll-mt-[84px] lg:scroll-mt-[88px] bg-[#FAF8F4] overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 py-9 sm:py-10 lg:py-10">
        {/* Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-4 sm:mb-5">
          <div className="courses-header-reveal inline-flex items-center gap-2 rounded-full border border-[#004654]/15 bg-[#004654]/5 px-3.5 py-1.5 mb-2.5">
            <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
            <span className="text-[11px] font-semibold tracking-[0.1em] text-[#004654] sm:text-xs">
              EXPLORE OUR COURSES
            </span>
          </div>

          <h2 className="courses-header-reveal text-3xl sm:text-4xl lg:text-[42px] xl:text-[44px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#080F20]">
            Find Your Path.{" "}
            <span className="text-[#004654]">
              Build Your Future<span className="text-[#EA580C]">.</span>
            </span>
          </h2>

          <p className="courses-header-reveal mt-2 text-[15px] sm:text-base leading-[1.6] text-[#52616B]">
            Discover the right learning path and develop practical skills for
            the world of technology.
          </p>
        </div>

        {/* Desktop (lg+) Horizontal Expanding Accordion Panels */}
        <div className="courses-panels-reveal">
          <div
            className="hidden lg:flex items-stretch gap-3 h-[396px] xl:h-[404px] w-full"
            role="region"
            aria-label="Course categories"
          >
            {courseCategories.map((category, index) => {
              const isActive = index === activeIndex;
              const IconComponent = category.icon;
              const panelId = `course-panel-${category.id}`;

              return (
                <div
                  key={category.id}
                  style={{ flexGrow: isActive ? 8.5 : 1 }}
                  className={`relative flex basis-0 min-w-0 rounded-[12px] overflow-hidden transition-[flex-grow,background-color,border-color] duration-700 ease-in-out ${
                    isActive
                      ? "bg-[#004654] text-white"
                      : "bg-[#E5EDEF] text-[#004654] border border-[#004654]/15 hover:bg-[#dae6e9] hover:border-[#004654]/30"
                  }`}
                >
                  {/* Collapsed Panel Trigger */}
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={false}
                      aria-controls={panelId}
                      aria-label={`${category.number} ${category.title}`}
                      className="w-full h-full flex flex-col items-center justify-between py-6 px-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#EA580C]"
                    >
                      <div className="flex flex-col items-center gap-3">
                        <span className="text-xs font-bold tracking-wider text-[#EA580C] tabular-nums">
                          {category.number}
                        </span>
                        <IconComponent
                          className="w-6 h-6 text-[#004654]"
                          strokeWidth={1.85}
                        />
                      </div>

                      <span className="[writing-mode:vertical-rl] rotate-180 text-[15px] font-semibold tracking-tight text-[#004654] whitespace-nowrap select-none">
                        {category.title}
                      </span>

                      <ArrowUpRight
                        className="w-4 h-4 text-[#004654]/75"
                        strokeWidth={2}
                      />
                    </button>
                  )}

                  {/* Expanded Panel Content */}
                  <div
                    id={panelId}
                    aria-hidden={!isActive}
                    className={`w-full h-full transition-opacity ${
                      isActive
                        ? "opacity-100 duration-500 delay-200"
                        : "opacity-0 pointer-events-none duration-150 absolute inset-0"
                    }`}
                  >
                    {isActive && (
                      <div className="w-full h-full min-w-[500px] xl:min-w-[660px] p-7 xl:p-8 grid grid-cols-[1.02fr_0.98fr] gap-5 xl:gap-6 items-center">
                        {/* Left Content Area */}
                        <div className="flex flex-col justify-center">
                          <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                            <span className="text-[#EA580C] tabular-nums">
                              {category.number}
                            </span>
                            <span className="text-[#C7DFE2]">—</span>
                            <span className="text-[#C7DFE2]">
                              LEARNING PATH
                            </span>
                          </div>

                          <h3 className="mt-1.5 text-2xl lg:text-[28px] xl:text-[32px] font-semibold text-white tracking-tight leading-[1.15]">
                            {category.title}
                          </h3>

                          <p className="mt-2 text-sm text-[#C7DFE2] leading-relaxed max-w-md">
                            {category.description}
                          </p>

                          <ul className="mt-3.5 space-y-1.5">
                            {category.courses.map((course) => (
                              <li
                                key={course}
                                className="flex items-center gap-2.5 text-[15px] xl:text-[16.5px] font-medium text-white leading-snug"
                              >
                                <Check
                                  className="w-4 h-4 text-[#EA580C] shrink-0"
                                  strokeWidth={2.4}
                                />
                                <span>{course}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5">
                            <button
                              type="button"
                              data-category-route={category.route}
                              onClick={() => handleExploreCourses(category)}
                              className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d64f09] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                              <span>Explore Courses</span>
                              <ArrowRight
                                size={16}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                              />
                            </button>
                          </div>
                        </div>

                        {/* Right Visual Area */}
                        <div className="flex items-center justify-center h-[300px] xl:h-[340px] w-full overflow-hidden">
                          <img
                            src={category.image}
                            alt={category.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain [mask-image:radial-gradient(ellipse_78%_74%_at_50%_50%,black_52%,transparent_96%)] select-none pointer-events-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile & Tablet (< lg) Vertical Accordion */}
          <div className="lg:hidden space-y-3">
            {courseCategories.map((category, index) => {
              const isActive = index === activeIndex;
              const IconComponent = category.icon;
              const mobilePanelId = `mobile-course-panel-${category.id}`;

              return (
                <div
                  key={category.id}
                  className={`rounded-[12px] overflow-hidden transition-colors duration-300 ${
                    isActive
                      ? "bg-[#004654] text-white"
                      : "bg-[#E5EDEF] text-[#004654] border border-[#004654]/15"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    aria-controls={mobilePanelId}
                    className="w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#EA580C]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold text-[#EA580C] tabular-nums shrink-0">
                        {category.number}
                      </span>
                      <IconComponent
                        className={`w-5 h-5 shrink-0 ${
                          isActive ? "text-[#C7DFE2]" : "text-[#004654]"
                        }`}
                        strokeWidth={1.85}
                      />
                      <span
                        className={`text-base sm:text-[17px] font-semibold tracking-tight truncate ${
                          isActive ? "text-white" : "text-[#004654]"
                        }`}
                      >
                        {category.title}
                      </span>
                    </div>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        isActive
                          ? "bg-white/10 text-white"
                          : "bg-white/70 text-[#004654]"
                      }`}
                    >
                      {isActive ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  {isActive && (
                    <div
                      id={mobilePanelId}
                      className="px-4 sm:px-5 pb-5 pt-1 space-y-4"
                    >
                      <p className="text-sm text-[#C7DFE2] leading-relaxed">
                        {category.description}
                      </p>

                      <div className="h-[205px] sm:h-[245px] w-full flex items-center justify-center overflow-hidden">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-contain [mask-image:radial-gradient(ellipse_78%_74%_at_50%_50%,black_52%,transparent_96%)] select-none pointer-events-none"
                        />
                      </div>

                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {category.courses.map((course) => (
                          <li
                            key={course}
                            className="flex items-center gap-2 text-[15px] font-medium text-white"
                          >
                            <Check
                              className="w-4 h-4 text-[#EA580C] shrink-0"
                              strokeWidth={2.4}
                            />
                            <span>{course}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-1">
                        <button
                          type="button"
                          data-category-route={category.route}
                          onClick={() => handleExploreCourses(category)}
                          className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d64f09] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                          <span>Explore Courses</span>
                          <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Minimal Synchronized Panel Navigation Row */}
          <div className="mt-4 flex items-center justify-between gap-4">
            {/* Left: Active Category Counter */}
            <div className="text-sm font-semibold tabular-nums">
              <span className="text-[#080F20]">{activeCategory.number}</span>
              <span className="text-[#52616B]"> / 0{courseCategories.length}</span>
            </div>

            {/* Center: Six Progress Indicators */}
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Course category indicators"
            >
              {courseCategories.map((category, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${category.title}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654] ${
                      isActive
                        ? "w-8 bg-[#EA580C]"
                        : "w-4 bg-[#C7DFE2] hover:bg-[#004654]/40"
                    }`}
                  />
                );
              })}
            </div>

            {/* Right: Circular Prev & Next Arrow Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous course category"
                className="w-9 h-9 rounded-full border border-[#004654]/25 bg-white text-[#004654] hover:bg-[#004654] hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654]"
              >
                <ArrowLeft size={16} strokeWidth={2} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next course category"
                className="w-9 h-9 rounded-full border border-[#004654]/25 bg-white text-[#004654] hover:bg-[#004654] hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654]"
              >
                <ArrowRight size={16} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademyCourses;
