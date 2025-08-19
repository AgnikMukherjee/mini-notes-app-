export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search notes..."
      className="border p-2 w-full"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
