const router = require("express").Router();
const matchController = require("./matchController");

router.route("/save").post(matchController.save);

router.route("/getByUserId/:userId").get(matchController.getByUserId);

module.exports = router;
