const express = require("express");
const cors = require("cors");
const AppError = require("./utils/appError");
const app = express();

app.use(require("helmet")());
const limiter = require("express-rate-limit")({
  max: 1000,
  windowMs: 1000,
  message: "Too many requests from this IP, please try again in an hour",
});
app.use(cors());

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

app.use(require("morgan")("dev"));
app.use(require("cookie-parser")());
app.use("/", limiter);
// app.use(express.json({ limit: "50mb" }));
app.use(require("xss-clean")());
app.use("/public", express.static(`public`));
app.use("/views", express.static(`views`));

// BODY PARSER
app.use(express.json({ limit: "600mb" }));
app.use(express.urlencoded({ extended: true, limit: "600mb" }));

// FILE UPLOAD
const fileUpload = require("express-fileupload");
app.use(
  fileUpload({
    limits: {
      fileSize: 100 * 1024 * 1024,
      // useTempFiles: true,
      // tempFileDir: path.join(__dirname, "public/tmp/"),
    },
  })
);

app.use(require('./routes'));

app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});
app.use(require("./controllers/error.controller"));


module.exports = app;