const prisma = require("../prisma");
const crypto = require("crypto");

exports.createShareLink = async (req, res) => {
  const { id } = req.params;

  const token = crypto.randomBytes(20).toString("hex");

  const link = await prisma.shareLink.create({
    data: {
      noteId: +id,
      token,
    },
  });

  await prisma.activityLog.create({
    data: {
      userId: req.user.userId,
      noteId: +id,
      action: "SHARE",
    },
  });

  res.json({ shareUrl: `/share/${token}` });
};

exports.getSharedNote = async (req, res) => {
  const { token } = req.params;

  const link = await prisma.shareLink.findUnique({
    where: { token },
    include: { note: true },
  });

  if (!link || !link.isActive)
    return res.status(404).json({ message: "Invalid link" });

  res.json(link.note);
};
