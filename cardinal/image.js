"use strict";

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const queue = [];
let working = { a: false };

const addImage = (path) => {
  queue.push(path);

  if (!working.a) check();
};

const check = async () => {
  if (working.a || !queue.length) return;
  // start process
  working.a = true;

  // get path of image
  const imagePath = queue.shift();

  try {
    // read image
    const oldImage = fs.readFileSync(imagePath);
    // compress image
    const newImage = await sharp(oldImage, { animated: true })
      .resize(500, 500, {
        fit: sharp.fit.inside,
        withoutEnlargement: true,
      })
      .webp({
        lossless: false,
        reductionEffort: 6,
      })
      .toBuffer();

    // delete old
    fs.unlinkSync(imagePath);
    // save new
    fs.writeFileSync(imagePath, newImage);
  } catch (err) {
    // console.log("Image cardinal error: ");
    // console.log(err);
    // console.log(queue);
    // queue.push(imagePath);
  }

  // end process
  working.a = false;
  check();
};

module.exports = { imageMinimizer: addImage };