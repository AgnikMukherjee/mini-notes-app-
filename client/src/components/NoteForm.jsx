import { useState, useEffect, useRef } from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

export default function NoteForm({ onSave, editingNote }) {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  useEffect(() => {
    if (!editorRef.current) return;
    quillRef.current = new Quill(editorRef.current, {
      theme: "snow",
      placeholder: "Write your note here..."
    });
  }, []);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setTags(editingNote.tags.join(", "));
      if (quillRef.current) quillRef.current.root.innerHTML = editingNote.content;
    }
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = quillRef.current.root.innerHTML;
    onSave({
      title,
      content,
      tags: tags.split(",").map((tag) => tag.trim())
    });
    setTitle("");
    setTags("");
    quillRef.current.root.innerHTML = "";
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-md shadow-md bg-white mb-4">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      <div ref={editorRef} className="mb-2 min-h-[150px]" />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full p-2 border mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {editingNote ? "Update Note" : "Add Note"}
      </button>
    </form>
  );
}
