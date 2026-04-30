import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import mediaRoutes from "./routes/media";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
app.use(express.json());
app.use("/api", mediaRoutes);

async function start() {
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/ai-media-gallery";
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

start().catch(console.error);
