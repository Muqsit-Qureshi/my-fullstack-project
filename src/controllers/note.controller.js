const prisma = require("../prisma");

// CREATE NOTE
exports.createNote = async (req, res) => {
  const { title, content } = req.body;

  const note = await prisma.note.create({
    data: {
      title,
      content,
      ownerId: req.user.userId,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId: req.user.userId,
      noteId: note.id,
      action: "CREATE",
    },
  });

  res.status(201).json(note);
};

// GET USER NOTES
exports.getNotes = async (req, res) => {
  const notes = await prisma.note.findMany({
    where: {
      OR: [
        { ownerId: req.user.userId },
        {
          collaborators: {
            some: { userId: req.user.userId },
          },
        },
      ],
    },
  });

  res.json(notes);
};

// UPDATE NOTE
exports.updateNote = async (req, res) => {
  const { id } = req.params;
  const { content, title } = req.body;

  const note = await prisma.note.findUnique({ where: { id: +id } });

  if (!note) return res.status(404).json({ message: "Note not found" });

  if (note.ownerId !== req.user.userId)
    return res.status(403).json({ message: "Not allowed" });

  const updated = await prisma.note.update({
    where: { id: +id },
    data: { title, content },
  });

  await prisma.activityLog.create({
    data: {
      userId: req.user.userId,
      noteId: note.id,
      action: "UPDATE",
    },
  });

  res.json(updated);
};

// DELETE NOTE
exports.deleteNote = async (req, res) => {
  const { id } = req.params;

  const note = await prisma.note.findUnique({ where: { id: +id } });

  if (!note) return res.status(404).json({ message: "Note not found" });

  if (note.ownerId !== req.user.userId)
    return res.status(403).json({ message: "Not allowed" });

  await prisma.note.delete({ where: { id: +id } });

  await prisma.activityLog.create({
    data: {
      userId: req.user.userId,
      noteId: note.id,
      action: "DELETE",
    },
  });

  res.json({ message: "Note deleted" });
};
