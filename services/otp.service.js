let otpStore = {}; // dummy in-memory store

async function generateOtp(phone) {
  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  otpStore[phone] = otp;
  setTimeout(() => delete otpStore[phone], 300000); // expire in 5 min
  return otp;
}

async function verifyOtp(phone, otp) {
  if (otpStore[phone] && otpStore[phone] === otp) {
    return { user_id: 1, phone, role: "Patient" }; // dummy user
  }
  return null;
}

module.exports = { generateOtp, verifyOtp };