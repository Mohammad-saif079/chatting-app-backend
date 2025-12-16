import multer from "multer";
import path from "path";
import fs from "fs";



const uploadDir = path.join(process.cwd(), "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}


const storage = multer.diskStorage({
    // where file will be saved
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },

    // how file will be named
    filename: (req, file, cb) => {
        const uniqueSuffix =
            Date.now() + "-" + Math.round(Math.random() * 1e9);

        const ext = path.extname(file.originalname);

        cb(null, uniqueSuffix + ext);
    },
});



const fileFilter = (req, file, cb) => {
    // allow only images
    if (file.mimetype.startsWith("image/")) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"), false);
    }
};



const upload = multer({
    storage,
    fileFilter
});



export default upload;
