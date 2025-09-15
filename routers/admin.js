const express = require('express')
const router = express.Router();

const adminControls = require('../controls/admin');

router.route("/subscribe").post(adminControls.subscribe);
router.route("/invite").post(adminControls.invite);

module.exports = router;