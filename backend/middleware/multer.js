const multer = require("multer");
const path = require("path");
const { fileTypeFromFile } = require("file-type");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../uploads"));
    },
    filename: function (req, file, cb) {

        file.originalname = Buffer
        .from(file.originalname, "latin1")
        .toString("utf8");

        const uniqueSuffix = Date.now() + "-" + Math.floor(Math.random() * 90000000) + 10000000;
        const fileExt = path.extname(file.originalname);

        cb(null, uniqueSuffix + fileExt);
    }
});


const allowedExtensions = new Set([
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".jpg",
    ".jpeg",
    ".png",
    ".webp",
    ".tiff",
    ".zip",
]);

const allowedMimeTypes = new Set([
    "application/pdf",

    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",

    "image/jpeg",
    "image/png",
    "image/webp",
    "image/tiff",

    "application/zip",
    "application/x-zip-compressed", 
]);


const upload = multer({ 
    storage,
    limits: {
        fileSize: 60 * 1024 * 1024,
        files: 1
    },
    fileFilter(req, file, cb) {

        const ext = path.extname(file.originalname).toLowerCase();

        if (
            !allowedExtensions.has(ext) ||
            !allowedMimeTypes.has(file.mimetype)
        ) {
            return cb(new Error("Unsupported file type"));
        }

        cb(null, true);
    }

});

module.exports = upload;

