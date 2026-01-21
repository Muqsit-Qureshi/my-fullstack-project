const express = require("express");
const cors = require("cors");
const prisma = require("./prisma");


const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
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