const { Router } = require("express");
const { blogModel } = require("../model/blog.model");
const router = Router();
require("../config/mongo.config");
router.get("/", async (req, res, next) => {
  const blogs = await blogModel.find();

  res.status(200).send({
    statusCode: res.statusCode,
    blogsLength: blogs.length,
    blogs,
  });
});
router.post("/", async (req, res) => {
  const { title, text } = req.body;
  const result = await blogModel.insertOne({
    title,
    text,
  });
  res.status(201).send(result);
});

router.get("/:id", async (req, res, next) => {
  const { id } = req.params;
  const blog = await blogModel.findOne({
    _id: id,
  });
  if (!blog) throw { statusCode: 404, message: "Blog not found!" };
  res.status(200).send({
    statusCode: res.statusCode,
    blog,
  });
});
router.put("/:id", async (req, res, next) => {
  const { id } = req.params;
  const blog = await blogModel.findOne({
    _id: id,
  });
  if (!blog) throw { statusCode: 404, message: "Blog not found!" };
  const { title, text } = req.body;
  const updatedBlog = await blogModel.updateOne(
    {
      _id: id,
    },
    {
      title,
      text,
    },
  );
  res.status(200).send({
    statusCode: res.statusCode,
    blog: updatedBlog,
  });
});

// second way
router.patch("/:id", async (req, res, next) => {
  const { id } = req.params;
  const blog = await blogModel.findOne({
    _id: id,
  });
  if (!blog) throw { statusCode: 404, message: "Blog not found!" };
  const newObject = req.body;
  Object.assign(blog, newObject);
  await blog.save();
  res.status(200).send({
    statusCode: res.statusCode,
    blog,
  });
});
router.delete("/:id", async (req, res, next) => {
  const { id } = req.params;
  const result = await blogModel.deleteOne({
    _id: id,
  });

  res.status(201).send(result);
});

router.post("/secondWay", async (req, res) => {
  const { title, text } = req.body;
  const newBlog = new blogModel({
    title,
    text,
  });
  await newBlog.save();
  res.status(200).send(newBlog);
});
module.exports = router;
