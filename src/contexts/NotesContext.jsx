import PropTypes from "prop-types";
import { useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { createNote } from "../utils/note";
import NotesContext from "./NotesContextContext";

function NotesProvider({ children }) {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [search, setSearch] = useState("");

  const addOrUpdateNote = (note) => {
    setNotes((prev) => {
      const exists = prev.find((n) => n.id === note.id);
      if (exists) {
        return prev.map((n) =>
          n.id === note.id ? createNote({ ...exists, ...note }) : n
        );
      }
      const newNote = createNote(note);
      return [newNote, ...prev];
    });
  };

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev
        .map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
        .sort((a, b) => Number(b.pinned) - Number(a.pinned))
    );
  };

  const filteredNotes = useMemo(() => {
    if (!search.trim()) return notes;
    const keyword = search.toLowerCase();
    return notes.filter((n) => {
      const text = `${n.title} ${n.content} ${(n.tags ?? []).join(
        " "
      )}`.toLowerCase();
      return text.includes(keyword);
    });
  }, [notes, search]);

  const value = {
    notes: filteredNotes,
    rawNotes: notes,
    addOrUpdateNote,
    deleteNote,
    togglePin,
    search,
    setSearch,
  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}

export { NotesProvider };
