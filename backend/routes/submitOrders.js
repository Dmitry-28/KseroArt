const express = require('express');
const pool = require('../db');
const router = express.Router();
const upload = require('../middleware/multer');
const yauzl = require("yauzl");
const path = require("path");
const fs = require("fs/promises");


router.post(
    '/',
    (req, res, next) => {

        upload.single("file")(req, res, function(err) {

            if (err) {

                if (err.code === "LIMIT_FILE_SIZE") {
                    return res.status(413).json({
                        message: "File too large. Maximum size is 60 MB"
                    });
                }

                return res.status(400).json({
                    message: err.message
                });
            }

            next();
        });

    },
    
    async (req, res) => {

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

        const forbiddenExtensions = new Set([
            ".exe",
            ".dll",
            ".msi",
            ".bat",
            ".cmd",
            ".com",
            ".scr",
            ".ps1",
            ".vbs",
            ".js",
            ".jar",
            ".reg",
            ".hta"
        ]);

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
        ]);

        let type;

        try {
            const { fileTypeFromFile } = await import('file-type');
        
            type = await fileTypeFromFile(req.file.path);
        } catch (error) {
            return res.status(400).json({
                message: "Invalid file"
            });
        }

        if (!type || !allowedMimeTypes.has(type.mime)) {
            await fs.unlink(req.file.path);

            return res.status(400).json({
                message: "Invalid file"
            });
        }

        if (type.mime === "application/zip" ||
            type.mime === "application/x-zip-compressed") {
            try {
                await checkZip(req.file.path);

            } catch(error) {

                await fs.unlink(req.file.path);

                return res.status(400).json({
                    message: "Invalid zip"
                });
            }
        }

        function checkZip(filePath) {
            return new Promise((resolve, reject) => {

                yauzl.open(filePath, { lazyEntries: true }, (err, zipfile) => {

                    if (err) {
                        return reject(err);
                    }

                    let totalsize = 0;

                    const MAX_UNCOMPRESSED_SIZE = 120 * 1024 * 1024;

                    zipfile.readEntry();

                    zipfile.on("entry", entry => {

                        totalsize += entry.uncompressedSize;

                        const ext = path.extname(entry.fileName).toLowerCase();

                        if (
                            forbiddenExtensions.has(ext) ||
                            !allowedExtensions.has(ext) ||
                            entry.fileName.includes("..") ||
                            totalsize > MAX_UNCOMPRESSED_SIZE
                        ) {
                            return reject(new Error("Invalid zip"));
                        }

                        zipfile.readEntry();
                    });


                    zipfile.on("end", () => {
                        resolve(true);
                    });

                });
            });
        }

        try {
            const {
                name,
                secondname,
                number,
                print_type,
                format,
                copies,
                comment
            } = req.body;

            const file = req.file;

            const result = await pool.query(
                `INSERT INTO orders (
                    client_name,
                    client_secondname,
                    client_phone,
                    print_type,
                    paper_format,
                    copies,
                    file_name,
                    file_path,
                    comment
                )
                VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
                [
                    name,
                    secondname,
                    number,
                    print_type,
                    format,
                    copies,
                    file.originalname,
                    file.filename,
                    comment
                ]
            );

            res.status(201).json(result.rows[0]);

        } catch (error) {

            if (req.file) {
                await fs.unlink(req.file.path).catch(() => {});
            }


            console.log(error);
            return res.status(500).json({
                message: "Invalid input"
            });
        }
    }

);



module.exports = router;