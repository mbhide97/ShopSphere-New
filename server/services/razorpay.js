// const Razorpay = require("razorpay");

// const razorpay = new Razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });

// module.exports = razorpay;

const Razorpay = require("razorpay");

console.log(
  "Razorpay Key ID Loaded:",
  process.env.RAZORPAY_KEY_ID?.startsWith("rzp_test_")
);

console.log(
  "Razorpay Secret Loaded:",
  Boolean(process.env.RAZORPAY_KEY_SECRET)
);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID?.trim(),
  key_secret: process.env.RAZORPAY_KEY_SECRET?.trim(),
});

module.exports = razorpay;