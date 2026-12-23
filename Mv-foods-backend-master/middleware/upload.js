const multer = require("multer");
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

// Multer config
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Helper to resolve folder by fieldname
const getUploadDir = (fieldname) => {
  if (fieldname === "category") return "uploads/category";
  if (fieldname === "banner") return "uploads/banner";
  if (fieldname === "images") return "uploads/product";
  if (fieldname === "companyProfile") return "uploads/company";
  return "uploads/others";
};

const convertToWebP = async (req, res, next) => {
  try {
    // 🔥 HANDLE SINGLE FILE
    if (req.file) {
      const uploadDir = getUploadDir(req.file.fieldname);
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filename =
        Date.now() + "-" + Math.round(Math.random() * 1e9) + ".webp";
      const filepath = path.join(uploadDir, filename);

      await sharp(req.file.buffer).webp({ quality: 80 }).toFile(filepath);

      req.file = {
        filename,
        path: filepath,
        mimetype: "image/webp",
        originalname: req.file.originalname,
      };
    }

    // 🔥 HANDLE MULTIPLE FILES
    if (req.files) {
      // Case 1: upload.array()
      if (Array.isArray(req.files)) {
        req.files = await Promise.all(
          req.files.map(async (file) => {
            const uploadDir = getUploadDir(file.fieldname);
            if (!fs.existsSync(uploadDir)) {
              fs.mkdirSync(uploadDir, { recursive: true });
            }

            const filename =
              Date.now() + "-" + Math.round(Math.random() * 1e9) + ".webp";
            const filepath = path.join(uploadDir, filename);

            await sharp(file.buffer).webp({ quality: 80 }).toFile(filepath);

            return {
              filename,
              path: filepath,
              mimetype: "image/webp",
              originalname: file.originalname,
            };
          })
        );
      }

      // Case 2: upload.fields()
      else {
        for (const field in req.files) {
          req.files[field] = await Promise.all(
            req.files[field].map(async (file) => {
              const uploadDir = getUploadDir(file.fieldname);
              if (!fs.existsSync(uploadDir)) {
                fs.mkdirSync(uploadDir, { recursive: true });
              }

              const filename =
                Date.now() + "-" + Math.round(Math.random() * 1e9) + ".webp";
              const filepath = path.join(uploadDir, filename);

              await sharp(file.buffer).webp({ quality: 80 }).toFile(filepath);

              return {
                filename,
                path: filepath,
                mimetype: "image/webp",
                originalname: file.originalname,
              };
            })
          );
        }
      }
    }

    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { upload, convertToWebP };
