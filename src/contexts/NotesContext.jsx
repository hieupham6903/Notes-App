import PropTypes from "prop-types";
import { useCallback, useEffect, useMemo, useState } from "react";
import NotesContext from "./NotesContextContext";
import {
  getNotes,
  createNoteRequest,
  updateNoteRequest,
  deleteNoteRequest,
} from "../services/notesService";

function NotesProvider({ children }) {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const sortByPinned = (items) =>
    [...items].sort((a, b) => Number(b.pinned) - Number(a.pinned));

  const loadNotes = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getNotes();
      setNotes(sortByPinned(data));
      setError(null);
    } catch (err) {
      setError(err?.message ?? "Không thể tải ghi chú");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const addOrUpdateNote = async (note) => {
    try {
      if (note.id) {
        const updated = await updateNoteRequest(note.id, note);
        setNotes((prev) =>
          sortByPinned(prev.map((n) => (n.id === updated.id ? updated : n)))
        );
      } else {
        const created = await createNoteRequest(note);
        setNotes((prev) => sortByPinned([created, ...prev]));
      }
    } catch (err) {
      setError(err?.message ?? "Không thể lưu ghi chú");
      throw err;
    }
  };

  const deleteNote = async (id) => {
    try {
      await deleteNoteRequest(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      setError(err?.message ?? "Không thể xóa ghi chú");
      throw err;
    }
  };

  const togglePin = async (id) => {
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    await addOrUpdateNote({ ...target, pinned: !target.pinned });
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
    loading,
    error,
    refresh: loadNotes,
  };

  return (
    <NotesContext.Provider value={value}>{children}</NotesContext.Provider>
  );
}

NotesProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export { NotesProvider };
