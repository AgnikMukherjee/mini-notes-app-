import { useState } from "react";

export default function TagInput({ tags = [], onChange, placeholder = "Add tag and press Enter" }) {
  const [input, setInput] = useState("");

  const addTag = (val) => {
    const t = String(val).trim().toLowerCase();
    if (!t) return;
    const next = Array.from(new Set([...(tags || []), t]));
    onChange(next);
    setInput("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(input);
    } else if (e.key === "Backspace" && !input && tags?.length) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (t) => onChange((tags || []).filter(x => x !== t));

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center gap-2 border rounded px-2 py-2">
        {(tags || []).map(t => (
          <span key={t} className="px-2 py-1 text-sm rounded-full bg-gray-200">
            {t}
            <button onClick={() => removeTag(t)} className="ml-2 text-xs">✕</button>
          </span>
        ))}
        <input
          className="flex-1 outline-none min-w-[120px]"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
        />
      </div>
      <p className="text-xs text-gray-500 mt-1">Tip: Press Enter or comma to add.</p>
    </div>
  );
}
