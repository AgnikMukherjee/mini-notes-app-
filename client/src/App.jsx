import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import NoteEditor from "./pages/NoteEditor";

export default function App() {
  return (
    <Router>
      <div className="p-4">
        <nav className="flex gap-4 mb-4 border-b pb-2">
          <Link to="/">Home</Link>
          <Link to="/new">New Note</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NoteEditor />} />
          <Route path="/edit/:id" element={<NoteEditor />} />
        </Routes>
      </div>
    </Router>
  );
}
