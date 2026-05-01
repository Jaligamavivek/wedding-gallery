import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import mediaRoutes from "./routes/media";

dotenv.config();
mongoose.set("bufferCommands", false);

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || "*",
  credentials: true,
}));
app.use(express.json());

// Health check endpoint to debug
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    env: {
      mongodb: !!process.env.MONGODB_URI,
      cloudinary: !!process.env.CLOUDINARY_CLOUD_NAME,
      nodeEnv: process.env.NODE_ENV,
    }
  });
});

app.use("/api", mediaRoutes);

// Global error handler
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("Unhandled error:", err);
  const message = err instanceof Error ? err.message : "Internal server error";
  res.status(500).json({ error: message });
});

// Connect to MongoDB once (cached for serverless)
let isConnected = false;
async function connectDB() {
  if (isConnected) return;
  const mongoUri = process.env.MONGODB_URI || "mongodb://localhost:27017/ai-media-gallery";
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 10000,
    bufferCommands: false,
  });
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
