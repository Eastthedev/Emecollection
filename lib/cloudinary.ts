import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: "dpseflu0i",
  secure: true,
});

export async function uploadImage(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          resource_type: "image",
          folder: "emecollection",
        },
        (error, result) => {
          if (error) {
            reject(error);
            return;
          }
          resolve(result!.secure_url);
        }
      )
      .end(buffer);
  });
}

export async function deleteImage(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId);
}