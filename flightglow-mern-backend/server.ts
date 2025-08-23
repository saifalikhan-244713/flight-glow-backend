const express = require("express");
const cors = require("cors");
import mongoose from "mongoose";

const dotenv = require("dotenv");
import authRoutes from "./routes/authRoutes";
import profileRoutes from "./routes/profileRoutes";
import travellerRoutes from "./routes/travellerRoutes";
import { Request, Response } from "express";  

dotenv.config();

const app = express();
app.use(express.json());

const allowedOrigins = [
  "http://localhost:3000",
  "https://flight-booking-nextjs.vercel.app",
];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

mongoose
  .connect(process.env.MONGO_URI || "")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/test", async (req: Request, res: Response) => {
  res.send("Test route1");
});

app.use("/api/", authRoutes);
app.use("/profile", profileRoutes);
app.use("/traveller", travellerRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
