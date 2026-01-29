import http from "http";
import { Server } from "socket.io";
import app from "./app.js";
import chatSocket from "./sockets/chat.js";

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

chatSocket(io);

server.listen(3000, () => {
  console.log("Server running on port 3000");
});
