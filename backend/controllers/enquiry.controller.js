import Enquiry from "../models/enquiry.model.js";
import { sendEnquiryEmails } from "../utils/Template.js";

const allowedCourses = [
    "Full Stack Development",
    "Web Development",
    "Mobile App Development",
    "MERN Stack Development",
    "Frontend Development",
    "Backend Development",
    "UI/UX Design",
    "Internship Program",
    "Not Sure – Need Guidance",
];

export const submitEnquiry = async (req, res) => {
    try {
        const {
            fullName,
            mobileNumber,
            email,
            city,
            interestedCourse,
            message = "",
        } = req.body || {};

        // Validate field types
        if (
            [
                fullName,
                mobileNumber,
                email,
                city,
                interestedCourse,
                message,
            ].some((field) => typeof field !== "string")
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid form details.",
            });
        }

        // Required field validation
        if (
            !fullName.trim() ||
            !mobileNumber.trim() ||
            !email.trim() ||
            !city.trim() ||
            !interestedCourse.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields.",
            });
        }

        // Full name validation
        if (
            fullName.trim().length < 2 ||
            fullName.trim().length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid full name.",
            });
        }

        // Mobile number validation
        if (!/^[6-9]\d{9}$/.test(mobileNumber.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid mobile number.",
            });
        }

        // Email validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address.",
            });
        }

        // City validation
        if (
            city.trim().length < 2 ||
            city.trim().length > 100
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid city name.",
            });
        }

        // Course validation
        if (!allowedCourses.includes(interestedCourse.trim())) {
            return res.status(400).json({
                success: false,
                message: "Please select a valid course.",
            });
        }

        // Input length validation
        if (
            email.length > 254 ||
            message.length > 2000
        ) {
            return res.status(400).json({
                success: false,
                message: "Input exceeds the allowed length.",
            });
        }

        // Save enquiry in MongoDB
        const enquiry = await Enquiry.create({
            fullName: fullName.trim(),
            mobileNumber: mobileNumber.trim(),
            email: email.trim(),
            city: city.trim(),
            interestedCourse: interestedCourse.trim(),
            message: message.trim(),
        });

        // Send emails after saving enquiry
        let emailStatus = {
            companyEmailSent: false,
            userEmailSent: false,
        };

        try {
            emailStatus = await sendEnquiryEmails(enquiry);

        } catch (error) {
            console.error(
                "Enquiry email error:",
                error.code || "UNKNOWN"
            );
        }

        // Check email status
        if (
            !emailStatus.companyEmailSent ||
            !emailStatus.userEmailSent
        ) {
            console.error(
                "Email notification incomplete:",
                enquiry._id,
                emailStatus
            );
        }

        // Success response
        return res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully.",
            enquiryId: enquiry._id,
            emailStatus,
        });

    } catch (error) {

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid enquiry details.",
            });
        }

        console.error(
            "Enquiry save error:",
            error.code || "UNKNOWN"
        );

        return res.status(500).json({
            success: false,
            message: "Failed to submit enquiry. Please try again.",
        });
    }
};