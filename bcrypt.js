const bcrypt = require("bcrypt");
const hashPassword = (pass) => {
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(pass, salt);
  return hash;
};
const verifyHashPassword = (pass, hashPass) => {
  return bcrypt.compareSync(pass, hashPass);
};
const hashed = hashPassword("123456");
console.log("hashed: ", hashed);
console.log("verify hashed: ", verifyHashPassword("12345", hashed));
