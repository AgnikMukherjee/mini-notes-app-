import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import QuillEditor from "../components/QuillEditor";
import TagInput from "../components/TagInput";

const API = "http://localhost:5000";

export default function NoteEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState([]);
  const [category, setCategory] = useState("");

  useEffect(() => {
    if (id) {
      axios.get(`${API}/notes/${id}`).then(res => {
        const n = res.data;
        setTitle(n.title || "");
        setContent(n.content || "");
        setTags(n.tags || []);
        setCategory(n.category || "");
      });
    }
  }, [id]);

  const handleSave = async () => {
    const payload = { title, content, tags, category };
    if (id) {
      await axios.put(`${API}/notes/${id}`, payload);
    } else {
      await axios.post(`${API}/notes`, payload);
    }
    navigate("/");
  };

  return (
    <div className="space-y-4">
      <input
        className="border p-2 w-full rounded"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <QuillEditor value={content} onChange={setContent} />

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Tags</label>
          <TagInput tags={tags} onChange={setTags} />
        </div>
        <div>
          <label className="block text-sm mb-1">Category</label>
          <input
            className="border p-2 w-full rounded"
            placeholder="e.g., work, personal"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
      </div>

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={handleSave}
      >
        Save
      </button>
    </div>
  );
}
