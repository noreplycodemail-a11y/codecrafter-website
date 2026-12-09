import { useState } from "react";
import AcademyHero from "../Components/AcademyComponent/AcademyHero";
import AcademyAbout from "../Components/AcademyComponent/AcademyAbout";
import AcademyCourses from "../Components/AcademyComponent/AcademyCourses";
import AcademyTechnologies from "../Components/AcademyComponent/AcademyTechnologies";
import AcademyWhyChoose from "../Components/AcademyComponent/AcademyWhyChoose";
import AcademyRoadmap from "../Components/AcademyComponent/AcademyRoadmap";
import AcademyTestimonials from "../Components/AcademyComponent/AcademyTestimonials";
import AcademyFAQ from "../Components/AcademyComponent/AcademyFAQ";
import AcademyCTA from "../Components/AcademyComponent/AcademyCTA";
import AcademyEnquiryModal from "../Components/AcademyComponent/AcademyEnquiryModal";

const Academy = () => {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");

  const handleOpenEnquiry = () => {
    try {
      const savedCategory = window.sessionStorage.getItem(
        "academySelectedCategory"
      );
      if (savedCategory) setSelectedCourse(savedCategory);
    } catch {
      // Ignore storage errors
    }
    setIsEnquiryModalOpen(true);
  };

  const handleOpenCourseEnquiry = (course) => {
    const selectedCourse = course || "";

    try {
      if (selectedCourse) {
        window.sessionStorage.setItem(
          "academySelectedCategory",
          selectedCourse
        );
      } else {
        window.sessionStorage.removeItem("academySelectedCategory");
      }
      window.sessionStorage.removeItem("academySelectedSlug");
    } catch (error) {
      console.warn("Unable to update the saved Academy course selection.", error);
    }

    setSelectedCourse(selectedCourse);
    setIsEnquiryModalOpen(true);
  };

  return (
    <main id="main-content">
      <AcademyHero onEnquireClick={handleOpenEnquiry} />

      {/* About Academy */}
      <AcademyAbout />

      {/* Development Courses */}
      <AcademyCourses
        onSelectCourseCategory={(cat) =>
          setSelectedCourse(cat?.title || cat || "")
        }
        onEnquireClick={handleOpenCourseEnquiry}
      />

      {/* Technology Ecosystem */}
      <AcademyTechnologies />

      {/* Why Choose Academy */}
      <AcademyWhyChoose />

      {/* Learning Roadmap */}
      <AcademyRoadmap />

      {/* Testimonials */}
      <AcademyTestimonials />

      {/* Frequently Asked Questions */}
      <AcademyFAQ />

      {/* Editorial CTA */}
      <AcademyCTA onEnquireClick={handleOpenEnquiry} />

      {/* Shared Enquiry Modal */}
      {isEnquiryModalOpen && (
        <AcademyEnquiryModal
          isOpen={isEnquiryModalOpen}
          onClose={() => setIsEnquiryModalOpen(false)}
          defaultCourse={selectedCourse}
        />
      )}
    </main>
  );
};

export default Academy;
