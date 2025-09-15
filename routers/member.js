const express = require("express");
const router = express.Router();

const memberControls = require("../controls/member");
const generalControls = require("../controls/general");
const adminControls = require("../controls/admin");
const { verifyJWT } = require("../utils/util");

// general routes for all
router.get("/me", verifyJWT, generalControls.reload);
router.route("/login").post(generalControls.login);
router.route("/logout").post(generalControls.logout);
router.route("/health").get(generalControls.health);

// Exclusively for members
router.route("/notes").get(memberControls.getNotes);
router.route("/notes").post(memberControls.postNotes);
router.route("/notes/:id").delete(memberControls.deleteNotes);
router.route("/notes/:id").put(memberControls.updateNotes);

// for safe side
router.route("/subscribe").post(adminControls.subscribe);
router.route("/admin").post(adminControls.invite);

module.exports = router;
