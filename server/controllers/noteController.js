import Note from "../models/Note.js";
import { success, error } from "../utils/apiResponse.js";

// Create note
export const createNote = async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const note = await Note.create({ title, content, tags });
    success(res, note, "Note created");
  } catch (err) {
    error(res, err.message);
  }
};

// Get notes with optional search
export const getNotes = async (req, res) => {
  try {
    const { search } = req.query;
    const query = search
      ? { $or: [
          { title: { $regex: search, $options: "i" } },
          { content: { $regex: search, $options: "i" } }
        ]}
      : {};
    const notes = await Note.find(query).sort({ pinned: -1, createdAt: -1 });
    success(res, notes, "Notes fetched");
  } catch (err) {
    error(res, err.message);
  }
};

// Update note
export const updateNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!note) return error(res, "Note not found", 404);
    success(res, note, "Note updated");
  } catch (err) {
    error(res, err.message);
  }
};

// Delete note
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) return error(res, "Note not found", 404);
    success(res, null, "Note deleted");
  } catch (err) {
    error(res, err.message);
  }
};
