// app/api/uploadthing/core.ts
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import cloudinary from "@/lib/cloudinary";

const f = createUploadthing();

export const ourFileRouter = {
  cloudFiles: f({
    image: { maxFileSize: "10MB" },
    video: { maxFileSize: "100MB" },
    "application/pdf": { maxFileSize: "20MB" },
    "application/zip": { maxFileSize: "50MB" }
  })
    // 👇 Pass metadata (like folder name) from client
    .middleware(async ({ req }) => {
      const folder = req.headers.get("x-upload-folder") || "default-folder";
      return { folder };
    })
    .onUploadComplete(async ({ file, metadata }) => {
      try {
        const uploaded = await cloudinary.uploader.upload(file.url, {
          resource_type: "auto",
          folder: metadata.folder // ✅ use dynamic folder
        });

        return {
          cloudinaryUrl: uploaded.secure_url,
          publicId: uploaded.public_id,
          folder: metadata.folder
        };
      } catch (err) {
        throw new UploadThingError("Cloudinary upload failed");
      }
    })
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
