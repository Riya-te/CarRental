import nodemailer from "nodemailer";

/**
 * Sends OTP email
 * @returns {boolean} true if sent, false if failed
 */
export const sendOtpMail = async (email, otp) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false, // TLS
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Gmail App Password
      },
    });

    await transporter.verify(); // ✅ ensures SMTP works

    await transporter.sendMail({
      from: `"Car Rental" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Login OTP",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Login Verification</h2>
          <p>Your OTP to login to <strong>Car Rental</strong> is:</p>
          <h1 style="letter-spacing: 4px;">${otp}</h1>
          <p>This OTP expires in <strong>5 minutes</strong>.</p>
          <p>If you did not request this, please ignore this email.</p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    console.error("❌ OTP EMAIL ERROR:", error.message);
    return false;
  }
};
