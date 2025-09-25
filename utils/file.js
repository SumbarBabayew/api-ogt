const path = require("path");
const { v4: uuidv4 } = require("uuid");
const fs = require("fs");
const { imageMinimizer } = require("../cardinal/image");

const uploadsDirPath = path.join(__dirname, "../public");

function saveFile(file, dest, options) {
  console.log(uploadsDirPath);
  // default options
  options = options || {};
  options.force = (options.force !== false && true) || false;
  options.image = (options.image !== false && true) || false;

  try {
    // destination folder
    let destination = path.join(uploadsDirPath, dest);
    // if folder doesn't exist create
    if (options.force && !fs.existsSync(destination))
      fs.mkdirSync(destination, { recursive: true });
    // create file name
    let ext = file.name.split(".").pop();
    console.log('ext: ', ext);
    console.log('filename', file);
    if (ext === "gif") options.image = false;
    let fileName = uuidv4() + "." + ext; // + "_" + file.name;
    // full file path
    const filePath = path.join(destination, fileName);

    // save file
    file.mv(filePath, (err) => {
      if (err) return;
      // if file is image MINIMIZE
      if (options.image) imageMinimizer(filePath);
    });

    // return path of file
    return path.join("/public", dest, fileName);
    // .split("\\").join("/");
  } catch (err) {
    // if any error return null
    // console.log(err);
    return null;
  }
}

exports.saveFiles = (files, dest, options = {}) => {
  options.force = false;
  try {
    let destination = path.join(uploadsDirPath, dest);
    if (!fs.existsSync(destination))
      fs.mkdirSync(destination, { recursive: true });

    return files.map((file) => saveFile(file, dest, options)).filter((e) => e);
  } catch (err) {
    console.log(err);
    return [];
  }
}

function deleteFile(dest) {
  console.log(dest);
  try {
    let destination = path.join(uploadsDirPath, dest.split("public").pop()); // strange [0]->[1]

    if (fs.existsSync(destination)) fs.unlinkSync(destination);

    return true;
  } catch (err) {
    // console.log(err);
    return null;
  }
}

function deleteFiles(arr) {
  for (let i in arr) deleteFile(arr[i]);
}

exports.deleteFile = (path_list) => {
  try {
    fs.unlink(path_list, function (err) {
      console.error("Delete file err: ", err);
    });
  } catch (err) {
    console.error(err);
  }
};

exports.deleteFiles = (path_list) => {
  for (let path of path_list) {
    try {
      fs.unlink(path, function (err) {
        console.error("Delete file err: ", err);
      });
    } catch (err) {
      console.error(err);

    }
  }
};

exports.uploadSingleImage = (Model, img_path, uuid) => {
  for (let path of path_list) {
    try {
      fs.unlink(path, function (err) {
        console.error(err);
      });
    } catch (err) {
      console.error(err);
    }
  }
};
