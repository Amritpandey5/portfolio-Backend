const Contact = require('../models/contact');

// Utility function for validation
const validateInput = (name, email, subject, message) => {
    if (!name || !email || !subject || !message) {
        return "All fields are required!";
    }

    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 50) {
        return "Name must be between 2 and 50 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
        return "Invalid email format";
    }

    if (subject.trim().length < 3 || subject.trim().length > 100) {
        return "Subject must be between 3 and 100 characters";
    }

    if (message.trim().length < 5 || message.trim().length > 1000) {
        return "Message must be between 5 and 1000 characters";
    }

    return null;
};

exports.contactHandler = async (req, res) => {
    try {
        let { name, email, subject, message } = req.body;

        // Trim inputs
        name = name?.trim();
        email = email?.trim();
        subject = subject?.trim();
        message = message?.trim();

        // Validate input
        const validationError = validateInput(name, email, subject, message);
        if (validationError) {
            return res.status(400).json({
                success: false,
                message: validationError
            });
        }

        // Optional: prevent spam (same email + message within short time)
        const recentMessage = await Contact.findOne({
            email,
            message,
            createdAt: { $gt: new Date(Date.now() - 5 * 60 * 1000) } // last 5 mins
        });

        if (recentMessage) {
            return res.status(429).json({
                success: false,
                message: "You have already sent this message recently. Please wait."
            });
        }

        // Save to DB
        await Contact.create({
            name,
            email,
            subject,
            message
        });

        return res.status(201).json({
            success: true,
            message: "Message sent successfully!"
        });

    } catch (error) {
        console.error("Contact API Error:", {
            message: error.message,
            stack: process.env.NODE_ENV === "development" ? error.stack : undefined
        });

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};