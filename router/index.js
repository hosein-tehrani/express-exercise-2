const { Router } = require("express");
const uploadRouter = require("./upload.router");
const authRouter = require("./auth.router");
const blogRouter = require("./blog.router");
const router = Router();

router.use("/upload", uploadRouter);
router.use("/auth", authRouter);
router.use("/blogs", blogRouter);

module.exports = router;
