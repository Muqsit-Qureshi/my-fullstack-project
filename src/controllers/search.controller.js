const prisma = require("../prisma");

exports.searchNotes = async (req, res) => {
  const { q } = req.query;

  const notes = await prisma.note.findMany({
    where: {
      AND: [
        {
          OR: [
            { title: { contains: q, mode: "insensitive" } },
            { content: { contains: q, mode: "insensitive" } },
          ],
        },
        {
          OR: [
            { ownerId: req.user.userId },
            {
              collaborators: {
                some: { userId: req.user.userId },
              },
            },
          ],
        },
      ],
    },
  });

  res.json(notes);
};
