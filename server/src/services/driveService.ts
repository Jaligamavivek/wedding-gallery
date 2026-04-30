import { v2 as cloudinary } from "cloudinary";

function getCloudinary() {
  const cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret = process.env.CLOUDINARY_API_SECRET;

  if (!cloud_name || !api_key || !api_secret) {
    throw new Error("Cloudinary credentials not set in environment variables");
  }

  cloudinary.config({ cloud_name, api_key, api_secret });
  return cloudinary;
}

export async function uploadFileToDrive(
  buffer: Buffer,
  fileName: string,
  mimeType: string
): Promise<{ fileId: string; thumbnailUrl: string; previewUrl: string }> {
  const cld = getCloudinary();

  const resourceType = mimeType.startsWith("video/")
    ? "video"
    : mimeType.startsWith("image/")
    ? "image"
    : "raw";

  const result = await new Promise<{
    public_id: string;
    secure_url: string;
    resource_type: string;
  }>((resolve, reject) => {
    const uploadStream = cld.uploader.upload_stream(
      {
        resource_type: resourceType,
        public_id: `ai-media-gallery/${Date.now()}-${fileName.replace(/\s+/g, "_")}`,
        overwrite: false,
      },
      (error, result) => {
        if (error) {
          console.error("Cloudinary upload error:", error);
          reject(error);
        } else {
          resolve(result as { public_id: string; secure_url: string; resource_type: string });
        }
      }
    );
    uploadStream.end(buffer);
  });

  const fileId = result.public_id;
  const thumbnailUrl = result.secure_url;
  const previewUrl =
    resourceType === "video"
      ? cld.url(fileId, { resource_type: "video", format: "mp4" })
      : thumbnailUrl;

  return { fileId, thumbnailUrl, previewUrl };
}
