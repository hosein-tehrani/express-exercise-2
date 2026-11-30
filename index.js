const express = require("express");
const { NotFoundError, ErrorHandler } = require("./utils/error-handler");
const allRouters = require("./router");
const serveFavicon = require("serve-favicon");
const path = require("path");
const serveIndex = require("serve-index");
const dotenv = require("dotenv");
const app = express();

// setting environment
dotenv.config();
const environment = process.env.NODE_ENV;
dotenv.config({
  path: path.join(__dirname, `.env.${environment}`),
});
app.use(serveFavicon(path.join(__dirname, "public", "icon.png")));
app.use("/ftp", express.static("public"));
app.use(
  "/ftp",
  serveIndex("public", {
    icon: true,
    stylesheet: path.join(__dirname, "public", "ftpStyle.css"),
  }),
);
app.use(express.json());
app.use(express.urlencoded());
app.use(allRouters);

app.use(NotFoundError);
app.use(ErrorHandler);
app.listen(process.env.PORT, () => {
  console.log("app serverd successfully: http://localhost:" + process.env.PORT);
});
