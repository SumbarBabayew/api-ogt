const jwt = require("jsonwebtoken");

const signToken = (id) => {
  return jwt.sign({ id }, "kerim", {
    expiresIn: "24h",
  });
};

exports.createSendToken = (user, statusCode, res) => {
  const token = signToken(user.id);

  res.cookie("jwt", token, {
    expires: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 дней
    // secure: true,
    httpOnly: true,
  });

  user.password = undefined;

  res.status(statusCode).json({
    token,
    user: {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      isSpeaker: user.isSpeaker,   // ✅ добавили
      speakerId: user.speakerId    // ✅ добавили
    }
  });
};
