const router = require("express").Router();
const messageController = require("./messageController");

router.route("/save").post(messageController.saveMessage);
router.route("/:conversationId").get(messageController.getMessages);

module.exports = router;
