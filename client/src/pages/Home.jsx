import { useEffect, useState } from "react";
import axios from "axios";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";

const API = "http://localhost:5000";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [allTags, setAllTags] = useState([]);
  const [selected, setSelected] = useState([]);

  const fetchNotes = async () => {
    const q = new URLSearchParams();
    if (search) q.set("search", search);
    if (selected.length) q.set("tags", selected.join(","));
    const res = await axios.get(`${API}/notes?${q.toString()}`);
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, [search, selected]);

  useEffect(() => {
    axios.get(`${API}/notes/tags`).then(res => setAllTags(res.data));
  }, []);

  const toggleTag = (t) => {
    const next = selected.includes(t)
      ? selected.filter(x => x !== t)
      : [...selected, t];
    setSelected(next);
  };

  const clearFilters = () => setSelected([]);

  // Split pinned and unpinned
  const pinnedNotes = notes.filter(n => n.pinned);
  const otherNotes = notes.filter(n => !n.pinned);

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />

      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {allTags.map(t => {
            const active = selected.includes(t);
            return (
              <button
                key={t}
                onClick={() => toggleTag(t)}
                className={`px-3 py-1 text-sm rounded-full border ${
                  active ? "bg-black text-white" : "bg-white"
                }`}
              >
                #{t}
              </button>
            );
          })}
          {selected.length > 0 && (
            <button onClick={clearFilters} className="ml-2 text-sm underline">
              Clear filters
            </button>
          )}
        </div>
      )}

      {/* Pinned Notes */}
      {pinnedNotes.length > 0 && (
        <div className="mt-6">
          <h2 className="font-semibold text-lg mb-2">Pinned</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {pinnedNotes.map(note => (
              <NoteCard key={note._id} note={note} onUpdate={fetchNotes} />
            ))}
          </div>
        </div>
      )}

      {/* Other Notes */}
      {otherNotes.length > 0 && (
        <div className="mt-8">
          {pinnedNotes.length > 0 && (
            <h2 className="font-semibold text-lg mb-2">Others</h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherNotes.map(note => (
              <NoteCard key={note._id} note={note} onUpdate={fetchNotes} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
