import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();
// configure once (best practice)
console.log("Cloudinary Config:", {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
}); 
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadLocalFileToCloudinary = async (
    filePath,
    folder = "uploads"
) => {
    const result = await cloudinary.uploader.upload(filePath, {
        folder,
        resource_type: "image",
    });

    return {
        url: result.secure_url,   // public HTTPS URL
        public_id: result.public_id,
    };
};

export default uploadLocalFileToCloudinary;
