const loginUser = async (req, res, next) => {
  res.send(req.body);
};
const registerUser = async (req, res, next) => {
  res.send(req.body);
};

module.exports = {
  loginUser,
  registerUser,
};