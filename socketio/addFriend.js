const REDIS = require("../redis");

const addFriend = async (socket, friendId, cb) => {
  if (friendId === socket.user.id) {
    cb({ done: false, errorMsg: "Cannot add self!" });
    return;
  }
  const friend = await REDIS.hgetall(`userid:${friendId}`);
  const currentFriendList = await REDIS.lrange(
    `friends:${socket.user.friendId}`,
    0,
    -1
  );
  if (!friend.id) {
    cb({ done: false, errorMsg: "User doesn't exist!" });
    return;
  }
  if (
    currentFriendList &&
    currentFriendList.indexOf(`${friendId}.${friend.id}`) !== -1
  ) {
    cb({ done: false, errorMsg: "Friend already added!" });
    return;
  }

  await REDIS.lpush(
    `friends:${socket.user.friendId}`,
    [friendId, friend.id].join(".")
  );

  const newFriend = {
    firstName: friendName,
    userid: friend.id,
    connected: friend.connected,
  };
  cb({ done: true, newFriend });
};

module.exports = addFriend;