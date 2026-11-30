const crypto = require("crypto");
const hashPassword = (pass) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(pass, salt, 1000, 64, "sha512")
    .toString("hex");
  const newHash = `$2s.${salt}.${hash}`;
  return newHash;
};
const verifyHashPassword = (pass, hashPass) => {
  const salt = hashPass.split(".")?.[1];
  console.log("verifyHashPassword", salt);

  const hash = crypto
    .pbkdf2Sync(pass, salt, 1000, 64, "sha512")
    .toString("hex");
  const newHash = `$2s.${salt}.${hash}`;
  return newHash === hashPass;
};
const hashed = hashPassword("123456");
console.log("hashed: ", hashed);
console.log("verify hashed: ", verifyHashPassword("123456", hashed));
