const multer = require("multer");
const path = require("path");
const fs = require("fs");
const uploadPath = path.join(process.cwd(), "public", "uploads");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    fs.mkdirSync(uploadPath, { recursive: true });

    cb(null, "public/uploads");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    console.log(file.mimetype);
    const whiteListFormat = [".png", ".jpg", ".jpeg", ".webp"];
    if (whiteListFormat.includes(ext)) {
      const fileName = Date.now() + ext;
      cb(null, fileName);
    } else {
      cb(new Error("only png, jpg, jpeg, webp format allowed!"));
    }
  },
});
const _2MB = 3 * 1000 * 1000;
const uploadFile = multer({
  storage,
  limit: {
    fileSize: _2MB,
  },
});

module.exports = {
  uploadFile,
};
