const express = require("express");
const cors = require("cors");
const prisma = require("./prisma");


const app = express();

const cors = require('cors');

const allowedOrigins = [
  "http://localhost:5173",
  "https://my-frontend-app-bice.vercel.app",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // allow requests with no origin (Postman, mobile apps)
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      } else {
        return callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/notes", require("./routes/note.routes"));
app.use("/api/share", require("./routes/share.routes"));







app.get("/", (req, res) => {
  res.send("API is running ");
});

app.get("/test-db", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

module.exports = app;