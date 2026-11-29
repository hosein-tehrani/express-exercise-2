const { Router } = require("express");
const {
  getBlogs,
  createBlog,
  getSingleBlog,
  editBlog,
  patchBlog,
  deleteBlog,
  thirdEdit,
} = require("../controller/blog.controller");
const router = Router();
require("../config/mongo.config");
router.get("/", getBlogs);
router.post("/", createBlog);
router.get("/:id", getSingleBlog);
router.put("/:id", editBlog);
// second way
router.patch("/:id", patchBlog);
// third way
router.put("/secondWay", thirdEdit);
router.delete("/:id", deleteBlog);

module.exports = router;
