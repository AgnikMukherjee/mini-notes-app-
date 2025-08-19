// routes/notes.js
import express from "express";
import Note from "../models/Note.js";

const router = express.Router();

/**
 * Create a new note
 * POST /notes
 */
router.post("/", async (req, res) => {
  try {
    const { title, content, tags, category } = req.body;

    const newNote = new Note({
      title,
      content,
      tags,
      category,
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (err) {
    res.status(500).json({ error: "Failed to create note" });
  }
});

/**
 * Get all notes (with search, tags, category filter)
 * GET /notes
 */
router.get("/", async (req, res) => {
  try {
    const { search, tags, category } = req.query;
    const query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { tags: { $regex: search, $options: "i" } },
      ];
    }

    if (tags) {
      query.tags = { $in: tags.split(",") };
    }

    if (category) {
      query.category = category;
    }

    const notes = await Note.find(query).sort({ pinned: -1, updatedAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notes" });
  }
});

/**
 * Get single note by id
 * GET /notes/:id
 */
router.get("/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });
    res.json(note);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch note" });
  }
});

/**
 * Update a note
 * PUT /notes/:id
 */
router.put("/:id", async (req, res) => {
  try {
    const { title, content, tags, category, pinned, archived } = req.body;

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, tags, category, pinned, archived },
      { new: true, runValidators: true }
    );

    if (!updatedNote) return res.status(404).json({ error: "Note not found" });

    res.json(updatedNote);
  } catch (err) {
    res.status(500).json({ error: "Failed to update note" });
  }
});

/**
 * Delete a note
 * DELETE /notes/:id
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) return res.status(404).json({ error: "Note not found" });
    res.json({ message: "Note deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete note" });
  }
});

/**
 * Toggle pin
 * PATCH /notes/:id/pin
 */
router.patch("/:id/pin", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    note.pinned = !note.pinned;
    await note.save();

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle pin" });
  }
});

/**
 * Toggle archive
 * PATCH /notes/:id/archive
 */
router.patch("/:id/archive", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ error: "Note not found" });

    note.archived = !note.archived;
    await note.save();

    res.json(note);
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle archive" });
  }
});

export default router;
