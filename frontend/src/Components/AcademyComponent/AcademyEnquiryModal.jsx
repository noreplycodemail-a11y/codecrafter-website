import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Mail,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import logo from "../../assets/CodeCrafterlogo.webp";

const courseOptionGroups = [
  {
    category: "Full Stack Development",
    courses: [
      "MERN Full Stack",
      "Python Full Stack",
      "PHP Laravel Full Stack",
      "Java Full Stack",
      ".NET Full Stack",
    ],
  },
  {
    category: "Frontend Development",
    courses: ["HTML5 & CSS5", "Advanced JavaScript", "React.js"],
  },
  {
    category: "Backend & Database",
    courses: [
      "Node.js & Express.js",
      "REST API Development",
      "MongoDB",
      "MSSQL",
    ],
  },
  {
    category: "Mobile App Development",
    courses: ["Flutter", "Android Development"],
  },
  {
    category: "UI/UX & Web Design",
    courses: [
      "UI/UX Design",
      "Wireframing & Prototyping",
      "Responsive Web Design",
    ],
  },
  {
    category: "Apprenticeship Programs",
    courses: [
      "FullStack MERN Apprenticeship",
      "FullStack .NET MVC Apprenticeship",
    ],
  },
];

const initialFormState = {
  fullName: "",
  mobileNumber: "",
  email: "",
  interestedCourse: "",
  message: "",
};

const validateMobileNumber = (rawValue) => {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    return "Mobile number is required.";
  }

  // Allow digits, spaces, hyphens, parentheses, and an optional leading +
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) {
    return "Enter a valid mobile number using digits only.";
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    return "Enter a valid 10–15 digit mobile number (e.g., +91 98765 43210).";
  }

  // Validate 10-digit Indian domestic mobile numbers or +91 numbers
  const localTenDigits =
    digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
  if (localTenDigits.length === 10 && !/^[6-9]\d{9}$/.test(localTenDigits)) {
    return "Enter a valid 10-digit mobile number starting with 6–9.";
  }

  return "";
};

const validateEnquiryForm = (data) => {
  const errors = {};

  if (!data.fullName.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  const mobileError = validateMobileNumber(data.mobileNumber);
  if (mobileError) {
    errors.mobileNumber = mobileError;
  }

  const emailTrimmed = data.email.trim();
  if (!emailTrimmed) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailTrimmed)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.interestedCourse) {
    errors.interestedCourse = "Please select a course or program.";
  }

  return errors;
};

const AcademyEnquiryModal = ({ isOpen, onClose, defaultCourse = "" }) => {
  const titleId = useId();
  const backdropRef = useRef(null);
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);
  const previousFocusRef = useRef(null);
  const openTlRef = useRef(null);
  const closeTlRef = useRef(null);
  const isClosingRef = useRef(false);

  const [prevDefaultCourse, setPrevDefaultCourse] = useState(defaultCourse);
  const [formData, setFormData] = useState({
    ...initialFormState,
    interestedCourse: defaultCourse,
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState("");

  // Synchronize defaultCourse when opened with a different course selection without clearing other user inputs
  if (defaultCourse !== prevDefaultCourse) {
    setPrevDefaultCourse(defaultCourse);
    setFormData((prev) => ({
      ...prev,
      interestedCourse: defaultCourse,
    }));
  }

  const handleRequestClose = useCallback(() => {
    if (isClosingRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || !modalRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    isClosingRef.current = true;
    openTlRef.current?.kill();

    const tl = gsap.timeline({
      onComplete: () => {
        onClose();
      },
    });

    tl.to(modalRef.current, {
      scale: 0.95,
      y: 15,
      opacity: 0,
      duration: 0.28,
      ease: "power2.in",
    }).to(
      backdropRef.current,
      {
        opacity: 0,
        duration: 0.24,
        ease: "power2.in",
      },
      "-=0.2"
    );

    closeTlRef.current = tl;
  }, [onClose]);

  // Opening GSAP animation respecting prefers-reduced-motion
  useLayoutEffect(() => {
    if (!isOpen) return;

    isClosingRef.current = false;

    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline();

        tl.fromTo(
          backdropRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.3, ease: "power2.out" }
        )
          .fromTo(
            modalRef.current,
            { scale: 0.95, y: 15, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, duration: 0.4, ease: "power3.out" },
            "-=0.22"
          )
          .from(
            ".modal-brand-heading-line",
            {
              yPercent: 108,
              opacity: 0,
              duration: 0.42,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.28"
          )
          .from(
            ".modal-form-stagger",
            {
              y: 10,
              opacity: 0,
              duration: 0.3,
              stagger: 0.04,
              ease: "power2.out",
            },
            "-=0.34"
          )
          .from(
            ".modal-editor-window",
            {
              y: 14,
              opacity: 0,
              duration: 0.38,
              ease: "power3.out",
            },
            0.22
          )
          .fromTo(
            ".editor-line-1",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.42, ease: "steps(16)" },
            0.62
          )
          .fromTo(
            ".editor-line-2",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.36, ease: "steps(14)" }
          )
          .fromTo(
            ".editor-line-3",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.36, ease: "steps(14)" }
          )
          .fromTo(
            ".editor-line-4",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.32, ease: "steps(12)" }
          )
          .fromTo(
            ".editor-line-5",
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: 0.14, ease: "steps(2)" }
          )
          .from(
            ".editor-build-badge",
            {
              y: 6,
              scale: 0.92,
              opacity: 0,
              duration: 0.32,
              ease: "power2.out",
            },
            "+=0.05"
          );

        openTlRef.current = tl;
      }, modalRef);

      return () => {
        ctx.revert();
      };
    });

    return () => {
      closeTlRef.current?.kill();
      openTlRef.current?.kill();
      media.revert();
    };
  }, [isOpen]);

  // Lock background scroll, manage focus restoration, Escape key, and focus trap
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      firstInputRef.current?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        handleRequestClose();
        return;
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (statusMessage) setStatusMessage("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const errors = validateEnquiryForm(formData);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusMessage("");
      return;
    }

    // Prepared payload structure preserving exact keys for future backend API integration
    const payload = {
      fullName: formData.fullName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      email: formData.email.trim(),
      interestedCourse: formData.interestedCourse,
      message: formData.message.trim(),
    };
    void payload;

    setStatusMessage(
      "Your details are validated, but this enquiry has not been submitted yet because backend submission integration is pending."
    );
  };

  const getInputClass = (fieldName) =>
    `w-full h-[44px] rounded-[9px] border bg-[#F5F9FA] pl-10 pr-3.5 text-sm text-[#080F20] placeholder:text-[#64748B]/75 transition-all duration-200 focus:outline-none focus:ring-[3px] focus:ring-[#A4DCE5]/45 ${
      fieldErrors[fieldName]
        ? "border-[#BE123C]/70 focus:border-[#BE123C]"
        : "border-[#DCE7E8] focus:border-[#004654]"
    }`;

  const iconClass = (fieldName) =>
    `pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
      fieldErrors[fieldName]
        ? "text-[#BE123C]"
        : "text-[#64748B] group-focus-within:text-[#004654]"
    }`;

  return createPortal(
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#080F20]/55 backdrop-blur-[5px] p-3 sm:p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleRequestClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-[840px] max-h-[92dvh] overflow-y-auto overflow-x-hidden rounded-[20px] bg-white shadow-[0_25px_60px_-15px_rgba(8,15,32,0.35)] flex flex-col md:flex-row"
      >
        {/* Top-right Close Button */}
        <button
          type="button"
          onClick={handleRequestClose}
          aria-label="Close enquiry modal"
          className="absolute top-3.5 right-3.5 md:top-5 md:right-5 z-20 w-9 h-9 rounded-full bg-[#F5F9FA] border border-[#DCE7E8] text-[#004654] hover:bg-[#004654] hover:border-[#004654] hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654]"
        >
          <X size={17} strokeWidth={2.2} />
        </button>

        {/* Left Branding Panel (38% on desktop, compact dark teal top header on mobile) */}
        <aside className="relative md:w-[38%] shrink-0 bg-[#004654] text-white px-5 py-4 sm:px-6 md:px-6 md:py-6 flex flex-col justify-between overflow-hidden">
          {/* Top Brand + Heading Content */}
          <div className="relative z-10 pr-10 md:pr-0">
            <img
              src={logo}
              alt="CodeCrafter Web Solutions"
              width="148"
              height="44"
              className="h-8 md:h-9 w-auto object-contain brightness-0 invert"
            />

            <p className="mt-3 md:mt-4 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A4DCE5]/90">
              YOUR NEXT CHAPTER
            </p>

            <h3 className="mt-1.5 text-xl sm:text-2xl md:text-[27px] font-semibold leading-[1.15] tracking-[-0.025em]">
              <span className="block overflow-hidden">
                <span className="modal-brand-heading-line block text-white">
                  Learn Today.
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="modal-brand-heading-line block text-[#A4DCE5]">
                  Lead Tomorrow.
                </span>
              </span>
            </h3>

            {/* Short Thin Cyan Decorative Line */}
            <div
              aria-hidden="true"
              className="mt-2.5 w-10 h-[2px] rounded-full bg-[#A4DCE5]/80 hidden md:block"
            />

            <p className="mt-2 md:mt-2.5 text-xs sm:text-[13.5px] leading-snug text-white/80 max-w-[260px]">
              Your journey towards a future in technology starts with a single
              step.
            </p>
          </div>

          {/* Animated Floating Code Editor Graphic (hidden on mobile) */}
          <div
            aria-hidden="true"
            className="hidden md:flex justify-center my-3.5 pointer-events-none select-none"
          >
            <div className="modal-editor-window relative w-full max-w-[266px] pb-2.5 pr-1.5">
              {/* Subtle Offset Editor Outline for Layered Depth */}
              <div className="absolute top-2 left-2 right-0 bottom-0 rounded-[12px] border border-[#A4DCE5]/30 bg-[#042430]/50" />

              {/* Main Floating Code Editor Window */}
              <div className="relative z-10 rounded-[12px] border border-[#A4DCE5]/50 bg-[#052936] shadow-[0_14px_28px_-10px_rgba(3,20,28,0.65)] overflow-hidden">
                {/* Window Header Bar */}
                <div className="flex items-center justify-between px-3 py-2 bg-[#073646] border-b border-[#A4DCE5]/20">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FB923C]/90" />
                    <span className="w-2 h-2 rounded-full bg-[#A4DCE5]/85" />
                    <span className="w-2 h-2 rounded-full bg-white/55" />
                  </div>
                  <span
                    style={{
                      fontFamily:
                        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                    }}
                    className="text-[10.5px] tracking-wide text-[#A4DCE5]/85"
                  >
                    future.js
                  </span>
                </div>

                {/* Syntax-Highlighted Monospace Code */}
                <div
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                  }}
                  className="px-3.5 py-3 text-[12px] leading-[1.62] tracking-normal"
                >
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#A4DCE5]/35">
                      1
                    </span>
                    <span className="editor-line-1 inline-block">
                      <span className="text-[#FB923C]">const</span>{" "}
                      <span className="text-white">future</span>{" "}
                      <span className="text-[#A4DCE5]">= {"{"}</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#A4DCE5]/35">
                      2
                    </span>
                    <span className="editor-line-2 inline-block">
                      {"  "}
                      <span className="text-[#A4DCE5]">learn:</span>{" "}
                      <span className="text-[#E0F7FA]">true</span>
                      <span className="text-[#A4DCE5]">,</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#A4DCE5]/35">
                      3
                    </span>
                    <span className="editor-line-3 inline-block">
                      {"  "}
                      <span className="text-[#A4DCE5]">build:</span>{" "}
                      <span className="text-[#E0F7FA]">true</span>
                      <span className="text-[#A4DCE5]">,</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#A4DCE5]/35">
                      4
                    </span>
                    <span className="editor-line-4 inline-block">
                      {"  "}
                      <span className="text-[#A4DCE5]">grow:</span>{" "}
                      <span className="text-[#E0F7FA]">true</span>
                    </span>
                  </div>
                  <div className="flex items-center whitespace-pre">
                    <span className="w-4 text-[10.5px] text-[#A4DCE5]/35">
                      5
                    </span>
                    <span className="editor-line-5 inline-block text-[#A4DCE5]">
                      {"};"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Floating Completion Badge */}
              <div className="editor-build-badge absolute bottom-0 right-0 z-20 flex items-center gap-1.5 rounded-full bg-white border border-[#DCE7E8] px-2.5 py-1 shadow-[0_8px_18px_-6px_rgba(4,24,33,0.5)]">
                <CheckCircle2
                  size={13}
                  strokeWidth={2.4}
                  className="text-[#00758A] shrink-0"
                />
                <span className="text-[11px] font-semibold tracking-wide text-[#004654] whitespace-nowrap">
                  Build Ready
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Tagline */}
          <div className="relative z-10 hidden md:flex items-center gap-2.5 pt-2 border-t border-white/15">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A4DCE5]">
              LEARN. BUILD. BECOME.
            </span>
          </div>
        </aside>

        {/* Right Enquiry Form Panel (62% on desktop, pure white background) */}
        <div className="md:w-[62%] bg-white px-5 py-5 sm:px-6 sm:py-6 md:px-7 md:py-6 flex flex-col justify-center">
          {/* Form Header */}
          <div className="modal-form-stagger pb-3.5 border-b border-[#DCE7E8] md:pr-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#00758A]">
              LET&apos;S CONNECT
            </p>
            <h2
              id={titleId}
              className="mt-1 text-xl sm:text-2xl font-semibold tracking-[-0.025em] text-[#080F20]"
            >
              Start Your Journey
              <span className="text-[#004654]">.</span>
            </h2>
            <p className="mt-1 text-xs sm:text-[13.5px] leading-snug text-[#52616B]">
              Tell us a little about yourself and the course you&apos;re
              interested in.
            </p>
          </div>

          {/* Enquiry Form */}
          <form
            noValidate
            onSubmit={handleSubmit}
            className="mt-4 space-y-3"
          >
            {/* Full Name (Full Width) */}
            <div className="modal-form-stagger">
              <label
                htmlFor="academy-full-name"
                className="block text-[13px] font-medium text-[#004654] mb-1"
              >
                Full Name <span className="text-[#00758A]">*</span>
              </label>
              <div className="relative group">
                <UserRound size={16} className={iconClass("fullName")} />
                <input
                  ref={firstInputRef}
                  id="academy-full-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  className={getInputClass("fullName")}
                />
              </div>
              {fieldErrors.fullName && (
                <p className="mt-1 text-xs text-[#BE123C]">
                  {fieldErrors.fullName}
                </p>
              )}
            </div>

            {/* Mobile Number & Email Address (Same Row on >= sm) */}
            <div className="modal-form-stagger grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="academy-mobile"
                  className="block text-[13px] font-medium text-[#004654] mb-1"
                >
                  Mobile Number <span className="text-[#00758A]">*</span>
                </label>
                <div className="relative group">
                  <Phone size={16} className={iconClass("mobileNumber")} />
                  <input
                    id="academy-mobile"
                    name="mobileNumber"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(fieldErrors.mobileNumber)}
                    className={getInputClass("mobileNumber")}
                  />
                </div>
                {fieldErrors.mobileNumber && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.mobileNumber}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="academy-email"
                  className="block text-[13px] font-medium text-[#004654] mb-1"
                >
                  Email Address <span className="text-[#00758A]">*</span>
                </label>
                <div className="relative group">
                  <Mail size={16} className={iconClass("email")} />
                  <input
                    id="academy-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={getInputClass("email")}
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-xs text-[#BE123C]">
                    {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Interested Course (Full Width) */}
            <div className="modal-form-stagger">
              <label
                htmlFor="academy-course-select"
                className="block text-[13px] font-medium text-[#004654] mb-1"
              >
                Interested Course <span className="text-[#00758A]">*</span>
              </label>
              <div className="relative group">
                <GraduationCap
                  size={16}
                  className={iconClass("interestedCourse")}
                />
                <select
                  id="academy-course-select"
                  name="interestedCourse"
                  required
                  value={formData.interestedCourse}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.interestedCourse)}
                  className={`${getInputClass("interestedCourse")} appearance-none pr-10 cursor-pointer ${
                    !formData.interestedCourse ? "text-[#64748B]/75" : ""
                  }`}
                >
                  <option value="">Select a course or program</option>
                  {courseOptionGroups.map((group) => (
                    <optgroup key={group.category} label={group.category}>
                      <option value={group.category}>
                        {group.category} (General Track)
                      </option>
                      {group.courses.map((course) => (
                        <option key={course} value={course}>
                          {course}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#64748B] transition-colors duration-200 group-focus-within:text-[#004654]"
                />
              </div>
              {fieldErrors.interestedCourse && (
                <p className="mt-1 text-xs text-[#BE123C]">
                  {fieldErrors.interestedCourse}
                </p>
              )}
            </div>

            {/* Optional Compact Message */}
            <div className="modal-form-stagger">
              <label
                htmlFor="academy-message"
                className="block text-[13px] font-medium text-[#004654] mb-1"
              >
                Message{" "}
                <span className="text-[#64748B] font-normal">(Optional)</span>
              </label>
              <textarea
                id="academy-message"
                name="message"
                rows={2}
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your learning goals or questions..."
                className="w-full rounded-[9px] border border-[#DCE7E8] bg-[#F5F9FA] px-3.5 py-2 text-sm text-[#080F20] placeholder:text-[#64748B]/75 focus:border-[#004654] focus:outline-none focus:ring-[3px] focus:ring-[#A4DCE5]/45 transition-all duration-200 resize-none"
              />
            </div>

            {/* Pending Backend Integration Notice */}
            {statusMessage && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-[10px] border border-[#A4DCE5] bg-[#F5F9FA] px-3.5 py-2 text-xs text-[#004654]"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-[#00758A]" />
                <span>{statusMessage}</span>
              </div>
            )}

            {/* Full-Width Pill Submit Button Matching AcademyCTA */}
            <div className="modal-form-stagger pt-1">
              <button
                type="submit"
                className="group w-full h-[50px] rounded-full bg-[#004654] pl-6 pr-1.5 flex items-center justify-between text-[15px] font-semibold text-white transition-colors duration-350 ease-out hover:bg-[#080F20] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#004654]"
              >
                <span aria-hidden="true" className="w-9 h-9 shrink-0" />
                <span>Submit Enquiry</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#004654] flex items-center justify-center shrink-0 transition-colors duration-350 ease-out group-hover:bg-[#A4DCE5]">
                  <ArrowUpRight
                    size={17}
                    strokeWidth={2.2}
                    className="transition-transform duration-350 ease-out group-hover:rotate-45 group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AcademyEnquiryModal;
