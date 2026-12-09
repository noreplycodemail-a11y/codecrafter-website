import { useLayoutEffect, useRef } from "react";
import {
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
    id: "web-development",
    title: "Web Development",
    icon: Code2,
    duration: "To be confirmed",
    level: "To be confirmed",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    categoryId: "frontend",
    enquiryCourse: "Frontend Development",
  },
  {
    id: "python-programming",
    title: "Python Programming",
    icon: Terminal,
    duration: "To be confirmed",
    level: "To be confirmed",
    topics: ["Python basics", "Automation", "APIs", "Simple data work"],
    enquiryCourse: "",
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    icon: Binary,
    duration: "To be confirmed",
    level: "To be confirmed",
    topics: ["Problem solving", "Interview preparation"],
    enquiryCourse: "",
  },
  {
    id: "full-stack-development",
    title: "Full Stack Development",
    icon: Layers,
    duration: "To be confirmed",
    level: "To be confirmed",
    topics: ["Frontend", "Backend", "Databases"],
    categoryId: "full-stack",
    enquiryCourse: "Full Stack Development",
  },
];

const AcademyCourses = ({ onSelectCourseCategory, onEnquireClick }) => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!sectionRef.current) return;

      const ctx = gsap.context(() => {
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
          );
      }, sectionRef);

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

          <h2 className="mt-3 text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-[#080F20] sm:text-4xl lg:text-[42px]">
            <span className="block overflow-hidden pb-[0.14em] -mb-[0.1em]">
              <span className="courses-heading-reveal block">
                Find Your Path.{" "}
                <span className="text-[#004654]">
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
          className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-5 xl:grid-cols-4"
          aria-label="Available courses"
        >
          {courseCards.map((course) => {
            const IconComponent = course.icon;

            return (
              <div key={course.id} className="course-card-reveal flex h-full">
                <article
                  aria-labelledby={`course-title-${course.id}`}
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
                    id={`course-title-${course.id}`}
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
                          className="course-topic-tag rounded-full bg-[#E4F0EF]/75 px-2.5 py-1.5 text-xs font-medium text-[#004654]"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-auto pt-4">
                    <span
                      aria-hidden="true"
                      className="course-card-divider pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#DCE7E8]"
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
                    onClick={() => handleCourseEnquiry(course)}
                    className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-between rounded-xl bg-[#004654] px-4 text-sm font-semibold text-white transition-colors duration-[380ms] ease-out group-hover:bg-[#C2410C] hover:bg-[#C2410C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EA580C] motion-reduce:transition-none"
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
          })}
        </div>
      </div>
    </section>
  );
};

export default AcademyCourses;
