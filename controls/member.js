const user = require("../models/Users");
const subscriptions = require("../models/Subscriptions");
const notes = require("../models/Notes");
const notes_owner = require("../models/Notes_Owner");
const { createToken, getRole } = require("../utils/util");
const jwt = require("jsonwebtoken");

const getNotes = async (req, res) => {
  console.log("In getNotes");
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie

    const token = cookies.jwt;
    let tenant_id = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid

      console.log("decoded", decoded);
      tenant_id = decoded.tenant_id;
    });

    if (!tenant_id) return res.sendStatus(403);

    const Notes = await notes.find({ tenant_id }).exec();

    return res.json({ Notes });
  } catch (error) {
    console.error("Error fetching notes:", error);
    return res.status(500).json({ message: "Server error fetching notes" });
  }
};

const getNotesCount = async (tenant_id) => {
  try {
    const ownedNotes = await notes.find({ tenant_id }).exec();
    return ownedNotes.length;
  } catch (error) {
    console.error("Error counting notes:", error);
    return 0;
  }
};

const postNotes = async (req, res) => {
  console.log("In postNotes");
  console.log(req.body);
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie

    const token = cookies.jwt;
    let tenant_id = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid
      console.log("decoded", decoded);
      tenant_id = decoded.tenant_id;
    });

    const notesCount = await getNotesCount(tenant_id);
    const subscribed = await subscriptions
      .findOne({ tenant_id })
      .select("isTrue")
      .exec();
    console.log("Notes count:", notesCount, "Subscribed:", subscribed);
    if (notesCount == 3 && !subscribed.isTrue) {
      return res.status(403).json({
        success: false,
        message: "Free tier limit reached. Please subscribe to add more notes.",
      });
    }

    const { note: newNote } = req.body;
    if (!newNote || newNote.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Note content cannot be empty." });
    }

    if (!tenant_id) return res.sendStatus(403);
    // Generate a new note_id (you might want to use a more robust method in production)
   
    await notes.create({ tenant_id, note: newNote });

    return res.json({
      success: true,
      message: "Note added successfully.",
    });
  } catch (error) {
    console.error("Error adding note:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error adding note." });
  }
};

const deleteNotes = async (req, res) => {
  console.log("In deleteNotes");
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie
    const token = cookies.jwt;
    let tenant_id = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid
      console.log("decoded", decoded);
      tenant_id = decoded.tenant_id;
    });

    if (!tenant_id) return res.sendStatus(403);
    const noteId = req.params.id;

    const noteToDelete = await notes.findOne({ _id: noteId, tenant_id }).exec();
    if (!noteToDelete) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found." });
    }
    await notes.deleteOne({ _id: noteId, tenant_id }).exec();
    return res.json({ success: true, message: "Note deleted successfully." });
  } catch (error) {
    console.error("Error deleting note:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error deleting note." });
  }
};

const updateNotes = async (req, res) => {
  console.log("In updateNotes");
  try {
    const cookies = req.cookies;
    if (!cookies?.jwt) return res.sendStatus(401); // Unauthorized if no jwt cookie
    const token = cookies.jwt;
    let tenant_id = 0;
    // Verify JWT token and extract tenant_id
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403); // Forbidden if JWT invalid
      console.log("decoded", decoded);
      tenant_id = decoded.tenant_id;
    });
    if (!tenant_id) return res.sendStatus(403);
    const noteId = req.params.id;
    const { note: updatedNote } = req.body;

    if (!updatedNote || updatedNote.trim() === "") {
      return res
        .status(400)
        .json({ success: false, message: "Note content cannot be empty." });
    }
    const noteToUpdate = await notes.findOne({ _id: noteId, tenant_id }).exec();
    if (!noteToUpdate) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found." });
    }
    noteToUpdate.note = updatedNote;
    await noteToUpdate.save();
    return res.json({ success: true, message: "Note updated successfully." });
  } catch (error) {
    console.error("Error updating note:", error);
    return res
      .status(500)
      .json({ success: false, message: "Server error updating note." });
  }
};
module.exports = {
  getNotes,
  postNotes,
  deleteNotes,
  updateNotes,
};
