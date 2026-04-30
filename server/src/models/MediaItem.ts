import mongoose, { Schema, Document } from "mongoose";

export interface IMediaItem extends Document {
  name: string;
  mimeType: string;
  fileId: string;
  category: "photo" | "video" | "document";
  uploadedAt: Date;
  thumbnailUrl: string;
  previewUrl: string;
}

const MediaItemSchema = new Schema<IMediaItem>({
  name: { type: String, required: true },
  mimeType: { type: String, required: true },
  fileId: { type: String, required: true },
  category: {
    type: String,
    enum: ["photo", "video", "document"],
    required: true,
  },
  uploadedAt: { type: Date, default: Date.now },
  thumbnailUrl: { type: String, required: true },
  previewUrl: { type: String, required: true },
});

export default mongoose.model<IMediaItem>("MediaItem", MediaItemSchema);
