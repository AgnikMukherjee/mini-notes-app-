import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000";

export default function NoteCard({ note, onUpdate }) {
  const handleDelete = async () => {
    await axios.delete(`${API}/notes/${note._id}`);
    onUpdate();
  };

  const togglePin = async () => {
    await axios.patch(`${API}/notes/${note._id}/pin`);
    onUpdate();
  };

  const toggleArchive = async () => {
    await axios.patch(`${API}/notes/${note._id}/archive`);
    onUpdate();
  };

  return (
    <div className="border p-4 rounded shadow bg-white">
      <div className="flex items-start justify-between">
        <h2 className="font-bold pr-3">{note.title}</h2>
        <button
          onClick={togglePin}
          className="text-sm text-gray-600 hover:text-black"
        >
          {note.pinned ? "Unpin" : "Pin"}
        </button>
      </div>

      <div
        className="prose max-w-none mt-2"
        dangerouslySetInnerHTML={{ __html: (note.content || "").substring(0, 180) + "..." }}
      />

      {note.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {note.tags.map(t => (
            <span key={t} className="px-2 py-1 text-xs rounded-full bg-gray-200">
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-3 mt-4 text-sm">
        <Link to={`/edit/${note._id}`} className="text-blue-600">Edit</Link>
        <button onClick={toggleArchive} className="text-gray-700">
          {note.archived ? "Unarchive" : "Archive"}
        </button>
        <button onClick={handleDelete} className="text-red-600">Delete</button>
      </div>
    </div>
  );
}
