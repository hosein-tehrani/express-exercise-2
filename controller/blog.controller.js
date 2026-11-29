const { blogModel } = require("../model/blog.model");

const getBlogs = async (req, res, next) => {
  const blogs = await blogModel.find();

  res.status(200).send({
    statusCode: res.statusCode,
    blogsLength: blogs.length,
    blogs,
  });
};
const createBlog = async (req, res) => {
  const { title, text } = req.body;
  const result = await blogModel.insertOne({
    title,
    text,
  });
  res.status(201).send(result);
};
const getSingleBlog = async (req, res, next) => {
  const { id } = req.params;
  const blog = await blogModel.findOne({
    _id: id,
  });
  if (!blog) throw { statusCode: 404, message: "Blog not found!" };
  res.status(200).send({
    statusCode: res.statusCode,
    blog,
  });
};
const editBlog = async (req, res, next) => {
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
};
// second way
const patchBlog = async (req, res, next) => {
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
};
//  third way
const thirdEdit = async (req, res) => {
  const { title, text } = req.body;
  const newBlog = new blogModel({
    title,
    text,
  });
  await newBlog.save();
  res.status(200).send(newBlog);
};
const deleteBlog = async (req, res, next) => {
  const { id } = req.params;
  const result = await blogModel.deleteOne({
    _id: id,
  });

  res.status(201).send(result);
};
module.exports = {
  getBlogs,
  createBlog,
  getSingleBlog,
  editBlog,
  patchBlog,
  deleteBlog,
  thirdEdit,
};
