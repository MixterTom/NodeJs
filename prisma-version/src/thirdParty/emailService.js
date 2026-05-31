import nodemailer from 'nodemailer';

class EmailService {
    constructor() {
        // Initialize the transporter
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com', // e.g. smtp.gmail.com
            port: process.env.SMTP_PORT || 587,
            secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
            auth: {
                user: process.env.SMTP_USER, // Your email address
                pass: process.env.SMTP_PASS, // Your app password
            },
        });
    }

    /**
     * Send an email
     * @param {string} to - Recipient email
     * @param {string} subject - Email subject
     * @param {string} text - Plain text body
     * @param {string} html - HTML body
     */
    async sendEmail(to, subject, text, html) {
        try {
            const info = await this.transporter.sendMail({
                from: `"${process.env.SMTP_FROM_NAME || 'Cinema Management'}" <${process.env.SMTP_USER}>`,
                to: to,
                subject: subject,
                text: text,
                html: html,
            });
            console.log("Message sent: %s", info.messageId);
            return info;
        } catch (error) {
            console.error("Error sending email:", error);
            throw error;
        }
    }
}

export default new EmailService();
