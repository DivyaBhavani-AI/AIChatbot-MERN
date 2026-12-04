import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import chatbotRoutes from "./routes/chatbot.route.js";
import authRoutes from "./routes/auth.route.js";

const app = express();
const port = process.env.PORT || 3000;

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,}));
app.use(express.json());
app.use("/bot/v1", chatbotRoutes);
app.use("/auth", authRoutes);

async function startServer() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");


  app.listen(port, () => {
    console.log(`App is running on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error("Error connecting to MongoDB:", error.message);
  process.exit(1);
});