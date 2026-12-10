import crypto from "crypto";

function generateOtp() {
  return crypto.randomInt(100000, 999999).toString();
}

function generateOtpHtml(otp) {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px;">
      <h2>Email Verification</h2>
      <p>Your OTP code is:</p>
      <h1 style="letter-spacing: 4px; color: #333;">${otp}</h1>
      <p>This code will expire in 5 minutes.</p>
    </div>
  `;
}

export { generateOtp, generateOtpHtml };