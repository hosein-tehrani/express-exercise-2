const { Router } = require("express");
const { uploadFile } = require("../middleware/multer");
const router = Router();

router.post("/", uploadFile.single("image"), async (req, res, next) => {
  console.log(req.file);
  res.send(req.file);
});
router.post("/multi", uploadFile.array("image", 3), async (req, res, next) => {
  console.log(req.files);
  res.send(req.files);
});
router.post(
  "/fields",
  uploadFile.fields([
    { name: "image", maxCount: 1 },
    { name: "cover", maxCount: 1 },
  ]),
  async (req, res, next) => {
    console.log(req.files);
    res.send(req.files);
  },
);
module.exports = router;
