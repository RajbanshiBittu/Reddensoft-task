import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';
import connectDB from './Config/db.config.js';
import userRoutes from './Routes/user.routes.js';

dotenv.config();
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// moute routes
app.use("/api/", userRoutes);
app.use("/api/signup", userRoutes);
app.use("/api/veryfy/:token", userRoutes);
app.use("/api/test-mail", userRoutes);
app.use("/api/verifyUser", userRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
