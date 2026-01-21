const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const prisma = require("../prisma");

let io;

const setupSocket = (server) => {
  io = new Server(server, {
     cors: {
    origin: [
      "http://localhost:5173",
      "https://my-frontend-app-bice.vercel.app",
    ],
    credentials: true,
  },
  });

    io.use((socket, next) => {
    const token = socket.handshake.auth?.token;

    if (!token) {
      return next(new Error("Unauthorized"));
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      socket.user = decoded; // { userId, role }
      next();
    } catch (err) {
      return next(new Error("Unauthorized"));
    }
  });

  // 🔌 CONNECTION
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id, "User:", socket.user.userId);

    socket.on("join-note", (noteId) => {
      socket.join(`note_${noteId}`);
    });

    //  STEP 5.2 — SAVE + BROADCAST NOTE UPDATE
    socket.on("note-update", async ({ noteId, content }) => {
      await prisma.note.update({
        where: { id: noteId },
        data: { content },
      });

      socket.to(`note_${noteId}`).emit("note-updated", content);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = { setupSocket };
