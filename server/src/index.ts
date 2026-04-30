import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import mediaRoutes from "./routes/media";

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  credentials: true,
}));
app.use(express.json());
app.use("/api", mediaRoutes);

// Connect to MongoDB once (cached for serverless)
let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/ai-media-gallery";
  await mongoose.connect(mongoUri);
  isConnected = true;
  console.log("MongoDB connected");
}

// For local dev
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  }).catch(console.error);
} else {
  // Connect on first request for serverless
  app.use(async (_req, _res, next) => {
    await connectDB();
    next();
  });
}

export default app;
