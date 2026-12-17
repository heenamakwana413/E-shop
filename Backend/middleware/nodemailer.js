const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

dotenv.config()
// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
 service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

module.exports = transporter