import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

export const fetchNotes = (search = "") => API.get(`/notes?search=${search}`);
export const createNote = (note) => API.post("/notes", note);
export const updateNote = (id, note) => API.put(`/notes/${id}`, note);
export const deleteNote = (id) => API.delete(`/notes/${id}`);
