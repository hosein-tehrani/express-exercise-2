const express = require("express");
const { NotFoundError, ErrorHandler } = require("./utils/error-handler");
const allRouters = require("./router");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("uploads"));
app.use(allRouters);

app.use(NotFoundError);
app.use(ErrorHandler);
app.listen(PORT, () => {
  console.log("app serverd successfully: http://localhost:" + PORT);
});
