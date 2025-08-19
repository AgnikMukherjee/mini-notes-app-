import { useEffect, useRef } from "react";
import Quill from "quill";

export default function QuillEditor({ value, onChange }) {
  const editorRef = useRef(null);
  const quillInstance = useRef(null);

  useEffect(() => {
    if (!editorRef.current) return;

    // Initialize only once
    if (!quillInstance.current) {
      quillInstance.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write your note...",
        modules: {
          toolbar: [
            [{ header: [1, 2, false] }],
            ["bold", "italic", "underline", "strike"],
            [{ list: "ordered" }, { list: "bullet" }],
            ["link", "image"],
            ["clean"],
          ],
        },
      });

      // Update parent on text change
      quillInstance.current.on("text-change", () => {
        onChange(quillInstance.current.root.innerHTML);
      });
    }
  }, [onChange]);

  // Update content when value changes
  useEffect(() => {
    if (quillInstance.current && value !== quillInstance.current.root.innerHTML) {
      quillInstance.current.root.innerHTML = value || "";
    }
  }, [value]);

  return <div ref={editorRef} className="h-60" />;
}
