const express = require("express");
const serveFavicon = require("serve-favicon");
const path = require("path");
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 3000;
app.use(cookieParser("a682e1a03b43787e9e4bc8f8c7b636b5"));
app.use(serveFavicon(path.join(__dirname, "public", "icon.png")));
app.get("/set-cookie", (req, res) => {
  res.cookie("name", "hossein", {
    maxAge: 50000,
    httpOnly: true,
    signed: true,
    secure: true,
    sameSite: "lax", // lax, strict, none
  });
  res.cookie("lastname", "tehrani");
  res.send("cookie saved!");
});
app.get("/get-cookie", (req, res) => {
  const cookies = req.cookies;
  const signedCookies = req.signedCookies;
  res.send({ cookies, signedCookies });
});
app.get("/clear-cookie/:name", (req, res) => {
  res.clearCookie(req.params.name);
  res.send("cookies has been deleted!");
});
app.listen(PORT, () => {
  console.log("app serverd successfully: http://localhost:" + PORT);
});
