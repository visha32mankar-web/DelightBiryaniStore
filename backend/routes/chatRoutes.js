const  express  = require("express");
const router = express.Router();

const{
    sendChatMessage,
} = require("../controllers/chatController");

router.post("/message", sendChatMessage);

module.exports =  router;