import express from "express";
import nodemailer from'nodemailer';
import bcrypt from'bcrypt';
import crypto from'crypto';
import dotenv from'dotenv';
// import { sendEmail } from "../utils/email.util.js";


const userRoutes = express.Router();
import User from '../Model/users.model.js';

dotenv.config();

const transporter = nodemailer.createTransport({ // define the transporter globally
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

// userRoutes.get("/", (req, res) => {
//   res.send("Welcome to Homepage.");
// });

userRoutes.get("/users", (req, res) => {
  res.send("User List");
});

userRoutes.post('/signup', async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password)
      return res.status(400).json({ message: 'All fields required' });

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const newUser = await User.create({ name, email, password: hashed, verificationToken: token });

    const hashed = await bcrypt.hash(password, 10);

    const token = crypto.randomBytes(32).toString('hex');

    const verifyLink = `${process.env.APP_BASE_URL}/api/users/verify/${token}`;

    await sendEmail(email, "Verify your account", `Click to verify: ${verifyLink}`);

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Verify your email - Reddensoft Task',
      html: `<h3>Hello ${name},</h3>
             <p>Please verify your email by clicking below:</p>
             <a href="${verifyLink}">Verify Email</a>`
    });

    res.status(201).json({ message: 'Signup successful. Please verify your email!' });

  } catch (err) {

    console.error(err);
    res.status(500).json({ message: 'Server error' });

  }
});

userRoutes.get('/verify/:token', async (req, res) => {
  try {
    const token = req.params.token;
    const user = await User.findOne({ verificationToken: token });

    if (!user) return res.status(400).send('Invalid or expired token.');

    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();

    res.send('Email verified successfully! now log in.');
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error.');
  }
});

userRoutes.get('/test-mail', async (req, res) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.SMTP_USER, // send test email to yourself
      subject: 'Test Mail from Nodemailer',
      text: 'If you received this, Nodemailer is working fine!'
    });
    res.send('Test email sent!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Email failed: ' + err.message);
  }
});

//verification route
userRoutes.get("/verifyUser", async (req, res) => {
  try {
    const token = req.params.token;

    const user = await User.findOne({ verificationToken: token });

    if (!user) return res.status(400).json({ message: "Invalid or expired token" });

    user.verified = true;
    user.verificationToken = undefined;
    await user.save();

    res.status(200).json({ message: "Email verified successfully!" });

  } catch (err) {

    console.log("Verification Error:", err);
    res.status(500).json({ message: "Server error" });
  }

});


export default userRoutes;
