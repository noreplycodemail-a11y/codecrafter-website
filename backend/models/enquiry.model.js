import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },

        mobileNumber: {
            type: String,
            required: true,
            match: /^[6-9]\d{9}$/,
        },

        email: {
            type: String,
            required: true,
            trim: true,
            maxlength: 254,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        },

        city: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 100,
        },

        interestedCourse: {
            type: String,
            required: true,
            trim: true,
            enum: [
                "Full Stack Development",
                "Web Development",
                "Mobile App Development",
                "MERN Stack Development",
                "Frontend Development",
                "Backend Development",
                "UI/UX Design",
                "Internship Program",
                "Not Sure – Need Guidance",
            ],
        },

        message: {
            type: String,
            trim: true,
            default: "",
            maxlength: 2000,
        },
    },
    {
        timestamps: true,
    }
);

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;