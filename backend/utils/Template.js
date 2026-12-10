import transporter from "../config/mailer.js";

// Prevent HTML injection
const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
    })[char]);

export const sendEnquiryEmails = async (enquiry) => {

    const companyEmail = process.env.EMAIL_USER;

    const safe = {
        fullName: escapeHtml(enquiry.fullName),
        mobileNumber: escapeHtml(enquiry.mobileNumber),
        email: escapeHtml(enquiry.email),
        city: escapeHtml(enquiry.city),
        interestedCourse: escapeHtml(enquiry.interestedCourse),
        message: escapeHtml(enquiry.message || "Not provided"),
    };

    // 1. Email to company
    const companyMailOptions = {
        from: `"CCWS Academy" <${companyEmail}>`,

        to: companyEmail,

        replyTo: enquiry.email,

        subject: "New Student Enquiry | CCWS Academy",

        text: `
New Student Enquiry - CCWS Academy

Full Name: ${enquiry.fullName}
Mobile Number: ${enquiry.mobileNumber}
Email: ${enquiry.email}
City: ${enquiry.city}
Interested Course: ${enquiry.interestedCourse}
Message: ${enquiry.message || "Not provided"}
        `,

        html: `
<div style="background:#F5F9FA;padding:30px 12px;font-family:Arial,sans-serif;">

    <div style="max-width:600px;margin:auto;background:#ffffff;border:1px solid #DCE7E8;border-radius:16px;overflow:hidden;">

        <div style="background:#004654;padding:28px;color:#ffffff;">

            <p style="margin:0;color:#A4DCE5;font-size:12px;letter-spacing:2px;">
                CCWS ACADEMY
            </p>

            <h1 style="font-size:25px;margin:12px 0 6px;">
                New Student Enquiry
            </h1>

            <p style="margin:0;font-size:14px;color:#E0F7FA;">
                A new enquiry has been submitted through the Academy website.
            </p>

        </div>

        <div style="padding:28px;">

            <h2 style="color:#004654;font-size:18px;margin-top:0;">
                Student Information
            </h2>

            <table style="width:100%;border-collapse:collapse;font-size:14px;color:#080F20;">

                <tr>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;color:#52616B;">
                        Full Name
                    </td>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;">
                        <strong>${safe.fullName}</strong>
                    </td>
                </tr>

                <tr>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;color:#52616B;">
                        Mobile Number
                    </td>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;">
                        ${safe.mobileNumber}
                    </td>
                </tr>

                <tr>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;color:#52616B;">
                        Email Address
                    </td>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;">
                        ${safe.email}
                    </td>
                </tr>

                <tr>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;color:#52616B;">
                        City
                    </td>
                    <td style="padding:12px;border-bottom:1px solid #DCE7E8;">
                        ${safe.city}
                    </td>
                </tr>

                <tr>
                    <td style="padding:12px;color:#52616B;">
                        Interested Course
                    </td>
                    <td style="padding:12px;color:#004654;">
                        <strong>${safe.interestedCourse}</strong>
                    </td>
                </tr>

            </table>

            <div style="margin-top:22px;background:#F5F9FA;border-left:3px solid #004654;padding:16px;border-radius:6px;">

                <strong style="color:#004654;">
                    Student Message
                </strong>

                <p style="font-size:14px;line-height:1.7;color:#52616B;margin-bottom:0;white-space:pre-wrap;overflow-wrap:anywhere;">
                    ${safe.message}
                </p>

            </div>

            <p style="font-size:14px;color:#52616B;line-height:1.6;margin-top:24px;">
                Please review the enquiry and connect with the student for further guidance.
            </p>

        </div>

        <div style="background:#004654;text-align:center;padding:20px;color:#ffffff;">

            <strong>Code Crafter Web Solutions</strong>

            <p style="font-size:12px;color:#A4DCE5;margin-bottom:0;">
                CCWS Academy | Learn. Build. Become.
            </p>

        </div>

    </div>

</div>
        `,
    };

    // 2. Confirmation email to student
    const userMailOptions = {
        from: `"CCWS Academy" <${companyEmail}>`,

        to: enquiry.email,

        replyTo: companyEmail,

        subject: "Thank You for Your Enquiry | CCWS Academy",

        text: `
Dear ${enquiry.fullName},

Thank you for your interest in CCWS Academy.

We have received your enquiry for ${enquiry.interestedCourse}.

Our academy team will connect with you for further guidance.

Best Regards,
CCWS Academy
Code Crafter Web Solutions

https://www.codecrafter.co.in/academy
        `,

        html: `
<div style="background:#F5F9FA;padding:30px 12px;font-family:Arial,sans-serif;">

    <div style="max-width:600px;margin:auto;background:#ffffff;border:1px solid #DCE7E8;border-radius:16px;overflow:hidden;">

        <div style="background:#004654;padding:35px 24px;text-align:center;color:#ffffff;">

            <p style="font-size:12px;letter-spacing:2px;color:#A4DCE5;margin:0;">
                CCWS ACADEMY
            </p>

            <h1 style="font-size:28px;margin:16px 0 8px;">
                Your Journey Starts Here.
            </h1>

            <p style="color:#A4DCE5;font-size:15px;margin:0;">
                Learn Today. Lead Tomorrow.
            </p>

        </div>

        <div style="padding:30px;">

            <h2 style="font-size:22px;color:#080F20;margin-top:0;">
                Hi ${safe.fullName},
            </h2>

            <p style="font-size:15px;line-height:1.8;color:#52616B;">
                Thank you for showing interest in CCWS Academy!
                We are excited to be a part of your learning journey.
            </p>

            <p style="font-size:15px;line-height:1.8;color:#52616B;">
                Your enquiry has been successfully received by our academy team.
            </p>

            <div style="background:#F0F7F7;border:1px solid #DCE7E8;border-radius:12px;padding:22px;margin:24px 0;">

                <p style="font-size:12px;letter-spacing:1px;color:#00758A;margin:0;">
                    YOUR SELECTED COURSE
                </p>

                <h3 style="font-size:20px;color:#004654;margin:10px 0 0;">
                    ${safe.interestedCourse}
                </h3>

            </div>

            <h3 style="color:#080F20;font-size:17px;">
                What's Next?
            </h3>

            <p style="font-size:14px;line-height:1.8;color:#52616B;">
                Our academy team will get in touch with you to provide course details, admission guidance, and information about the next steps.
            </p>

            <div style="text-align:center;margin:30px 0;">

                <a href="https://www.codecrafter.co.in/academy"
                   style="display:inline-block;background:#004654;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:30px;font-size:14px;font-weight:bold;">
                    Explore CCWS Academy
                </a>

            </div>

            <p style="font-size:14px;line-height:1.7;color:#52616B;">
                Best Regards,<br/>
                <strong style="color:#004654;">Team CCWS Academy</strong><br/>
                Code Crafter Web Solutions
            </p>

        </div>

        <div style="background:#004654;padding:22px;text-align:center;color:#ffffff;">

            <strong>Learn. Build. Become.</strong>

            <p style="font-size:12px;color:#A4DCE5;">
                Code Crafter Web Solutions
            </p>

            <a href="https://www.codecrafter.co.in/"
               style="color:#ffffff;font-size:12px;text-decoration:none;">
                www.codecrafter.co.in
            </a>

        </div>

    </div>

</div>
        `,
    };

    // Send both emails independently
    const results = await Promise.allSettled([
        transporter.sendMail(companyMailOptions),
        transporter.sendMail(userMailOptions),
    ]);

    return {
        companyEmailSent:
            results[0].status === "fulfilled" &&
            results[0].value.accepted?.length > 0,

        userEmailSent:
            results[1].status === "fulfilled" &&
            results[1].value.accepted?.length > 0,
    };
};