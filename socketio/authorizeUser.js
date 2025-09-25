const jwt = require('jsonwebtoken');
require("dotenv").config();
const jwtVerify = (token, secret) =>
    new Promise((resolve, reject) => {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) reject(err);
            resolve(decoded);
        });
    });
const authorizeUser = (socket, next) => {
    var token = socket.handshake.headers['token'];
    token = token.split(' ')[1];
    jwtVerify(token, "kerim")
        .then(decoded => {
            socket.user = { ...decoded };
            console.log('socket user is', socket.user);
            next();
        })
        .catch(err => {
            next(new Error("Not authorized"));
        });
};

module.exports = authorizeUser;