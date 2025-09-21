const jwt = require("jsonwebtoken");
const { generateOtp, verifyOtp } = require("../services/otp.service");

exports.requestOtp = async (req, res) => {
  const { phone } = req.body;
  const otp = await generateOtp(phone);
  console.log(`📱 OTP for ${phone}: ${otp}`);
  res.json({ message: "OTP sent (check server logs)" });
};

exports.login = async (req, res) => {
  const { phone, otp } = req.body;
  const user = await verifyOtp(phone, otp);
  if (!user) return res.status(401).json({ message: "Invalid OTP" });

  const token = jwt.sign(
    { user_id: user.user_id, phone: user.phone, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
};