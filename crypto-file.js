const crypto = require("crypto");
const fs = require("fs");
const filename = "index.txt";
const md5Sum = crypto.createHash("md5");
const stream = fs.createReadStream(filename);
stream.on("data", (chunk) => {
  md5Sum.update(chunk);
  console.log("reading...");
});
stream.on("end", () => {
  const hash = md5Sum.digest("hex");
  fs.writeFile("hashed.txt", hash, (err) => {
    if (err) console.log(err);
  });
  console.log("Done!");
});
