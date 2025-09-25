const REDIS = require("../redis");
const parseFriendList = require("./parseFriendList");

const onDisconnect = async socket => {
  await REDIS.hset(
    `userid:${socket.user.id}`,
    "connected",
    false
  );
  const friendList = await REDIS.lrange(
    `friends:${socket.user.id}`,
    0,
    -1
  );
  const friendRooms = await parseFriendList(friendList).then(friends =>
    friends.map(friend => friend.userid)
  );
  socket.to(friendRooms).emit("connected", false, socket.user.id);
};

module.exports = onDisconnect;