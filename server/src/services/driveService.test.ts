// Feature: ai-media-gallery — Upload service error handling
// Validates: Requirements 7.5

jest.mock("cloudinary", () => ({
  v2: {
    config: jest.fn(),
    uploader: {
      upload_stream: jest.fn(),
    },
    url: jest.fn().mockReturnValue("https://res.cloudinary.com/test/video/upload/test.mp4"),
  },
}));

import { uploadFileToDrive } from "./driveService";
import { v2 as cloudinary } from "cloudinary";

describe("uploadFileToDrive (Cloudinary)", () => {
  beforeEach(() => {
    process.env.CLOUDINARY_CLOUD_NAME = "test-cloud";
    process.env.CLOUDINARY_API_KEY = "123";
    process.env.CLOUDINARY_API_SECRET = "secret";
    jest.clearAllMocks();
  });

  it("returns fileId, thumbnailUrl, previewUrl on success for image", async () => {
    (cloudinary.uploader.upload_stream as jest.Mock).mockImplementation(
      (_opts: unknown, cb: (err: null, result: object) => void) => {
        const stream = { end: (buf: Buffer) => { cb(null, { public_id: "ai-media-gallery/test.jpg", secure_url: "https://res.cloudinary.com/test/image/upload/test.jpg", resource_type: "image" }); return stream; } };
        return stream;
      }
    );

    const result = await uploadFileToDrive(Buffer.from("data"), "test.jpg", "image/jpeg");
    expect(result.fileId).toBe("ai-media-gallery/test.jpg");
    expect(result.thumbnailUrl).toContain("cloudinary.com");
    expect(result.previewUrl).toContain("cloudinary.com");
  });

  it("throws a descriptive error when Cloudinary upload fails", async () => {
    (cloudinary.uploader.upload_stream as jest.Mock).mockImplementation(
      (_opts: unknown, cb: (err: Error, result?: unknown) => void) => {
        const stream = { end: () => { cb(new Error("Cloudinary upload failed")); return stream; } };
        return stream;
      }
    );

    await expect(
      uploadFileToDrive(Buffer.from("data"), "test.jpg", "image/jpeg")
    ).rejects.toThrow("Cloudinary upload failed");
  });
});
