var admin = require("firebase-admin");

var serviceAccount = require("./config/turkmen-forum-47134-firebase-adminsdk-anp2z-6a68266750.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;