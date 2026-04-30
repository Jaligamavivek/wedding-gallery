import { Request, Response } from "express";
import MediaItem from "../models/MediaItem";
import { uploadFileToDrive } from "../services/driveService";
import { deriveCategory } from "../utils/deriveCategory";

const ALLOWED_MIME_PREFIXES = ["image/", "video/", "application/", "text/"];

function isAllowedMime(mimeType: string): boolean {
  return ALLOWED_MIME_PREFIXES.some((prefix) => mimeType.startsWith(prefix));
}

export async function uploadMedia(req: Request, res: Response): Promise<void> {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: "No file provided" });
      return;
    }

    if (!isAllowedMime(file.mimetype)) {
      res.status(400).json({ error: `File type "${file.mimetype}" is not allowed` });
      return;
    }

    const { fileId, thumbnailUrl, previewUrl } = await uploadFileToDrive(file.buffer, file.originalname, file.mimetype);
    const category = deriveCategory(file.mimetype);

    const item = await MediaItem.create({
      name: file.originalname,
      mimeType: file.mimetype,
      fileId,
      category,
      thumbnailUrl,
      previewUrl,
    });

    res.status(201).json(item);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Upload failed";
    console.error("Upload error:", err);
    res.status(502).json({ error: message });
  }
}

export async function getAllMedia(_req: Request, res: Response): Promise<void> {
  try {
    const items = await MediaItem.find().sort({ uploadedAt: -1 });
    res.json(items);
  } catch (err: unknown) {
    res.status(500).json({ error: "Failed to fetch media" });
  }
}

export async function deleteMedia(req: Request, res: Response): Promise<void> {
  try {
    const deleted = await MediaItem.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404).json({ error: "Item not found" });
      return;
    }
    res.json({ message: "Deleted successfully" });
  } catch (err: unknown) {
    res.status(500).json({ error: "Delete failed" });
  }
}
