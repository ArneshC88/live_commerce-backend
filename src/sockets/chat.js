import redis from "../redisClient.js";

export default (io) => {
  io.on("connection", (socket) => {
    socket.on("joinStream", async (streamId) => {
      socket.join(streamId);
      await redis.incr(`stream:${streamId}:users`);
    });

    socket.on("message", async (data) => {
      await redis.rPush(`chat:${data.streamId}`, JSON.stringify(data));
      io.to(data.streamId).emit("message", data);
    });
  });
};
