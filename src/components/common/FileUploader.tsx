"use client";

import { UploadButton } from "@uploadthing/react";
import type { OurFileRouter } from "@/app/api/uploadthing/core";
import { useState } from "react";

interface FileUploaderProps {
  folder?: string;
}

export default function FileUploader({ folder = "default-folder" }: FileUploaderProps) {
  const [error, setError] = useState<string | null>(null);

  return (
    <div>
      <h2>Upload to Cloudinary (folder: {folder})</h2>
      <UploadButton<OurFileRouter>
        endpoint="cloudFiles"
        config={{
          headers: {
            "x-upload-folder": folder // 👈 dynamic folder
          }
        }}
        onClientUploadComplete={(res) => {
          console.log("Uploaded:", res);
          alert(`File uploaded to ${res[0].folder}! Cloudinary URL: ${res[0].cloudinaryUrl}`);
        }}
        onUploadError={(err) => {
          console.error("Upload failed:", err);

          // 👇 Handle common errors
          if (err.message.includes("File too large")) {
            setError("❌ File is too large. Please upload a smaller file.");
          } else if (err.message.includes("File type")) {
            setError("❌ Invalid file type. Please upload an image, video, PDF, or ZIP.");
          } else {
            setError("❌ Something went wrong during upload. Try again.");
          }
        }}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

// example useage
<h1>Upload Files</h1>;

{
  /* Upload to "user-avatars" folder */
}
<FileUploader folder="user-avatars" />;

{
  /* Upload to "documents" folder */
}
<FileUploader folder="documents" />;
