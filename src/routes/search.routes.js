const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const { searchNotes } = require("../controllers/search.controller");

router.get("/", auth, searchNotes);

module.exports = router;
