const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const {
  createShareLink,
  getSharedNote,
} = require("../controllers/share.controller");

router.post("/:id", auth, createShareLink);
router.get("/:token", getSharedNote);

module.exports = router;
