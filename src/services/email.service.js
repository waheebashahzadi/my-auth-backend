import nodemailer from "nodemailer";
import configs from "../config/config.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: configs.EMAIL_USER,
    pass: configs.EMAIL_PASS,
  },
});

async function sendEmail({ email, subject, text, html }) {
  console.log(`\n[EMAIL OTP] To: ${email} | ${text}\n`);

  if (!configs.EMAIL_USER || !configs.EMAIL_PASS || configs.EMAIL_PASS.includes("tumhara")) {
    return;
  }

  await transporter.sendMail({
    from: configs.EMAIL_USER,
    to: email,
    subject,
    text,
    html,
  });
}

export { sendEmail };