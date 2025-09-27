import io from "socket.io-client";

const SOCKET_URL = "http://localhost:8000"; // change to backend socket URL
export const socket = io(SOCKET_URL, { autoConnect: false });

export const connectSocket = () => {
  if (!socket.connected) socket.connect();
  socket.on("connect", () => console.log("Socket connected:", socket.id));
  socket.on("disconnect", () => console.log("Socket disconnected"));
};

export const sendMessage = (channel: string, message: any) => {
  socket.emit("sendMessage", { channel, message });
};

export const onNewMessage = (cb: (msg: any) => void) => {
  socket.on("newMessage", cb);
};
