import { useState } from "react";
import NoteCard from "../components/NoteCard";
import NoteModal from "../components/NoteModal";
import useNotes from "../contexts/useNotes";

function Home() {
  const {
    notes,
    addOrUpdateNote,
    deleteNote,
    togglePin,
    search,
    setSearch,
    loading,
    error,
    refresh,
  } = useNotes();

  const [editing, setEditing] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const handleSave = async (note) => {
    await addOrUpdateNote(note);
  };

  const pinned = notes.filter((n) => n.pinned);
  const others = notes.filter((n) => !n.pinned);

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container d-flex align-items-center">
          <span className="navbar-brand fw-semibold mb-0">Notes</span>
          <form className="d-none d-md-flex flex-grow-1 ms-4" role="search">
            <div className="input-group">
              <span className="input-group-text bg-white border-end-0">
                <i className="bi bi-search" />
              </span>
              <input
                className="form-control border-start-0"
                type="search"
                placeholder="Search Notes"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </form>
        </div>
      </nav>

      <main className="container py-4">
        <div className="d-md-none mb-3">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <i className="bi bi-search" />
            </span>
            <input
              className="form-control border-start-0"
              type="search"
              placeholder="Search Notes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {error && (
          <div className="alert alert-danger d-flex justify-content-between align-items-center">
            <span>{error}</span>
            <button
              type="button"
              className="btn btn-sm btn-light"
              onClick={refresh}
            >
              Thử lại
            </button>
          </div>
        )}

        {loading ? (
          <div className="text-center my-5">
            <div className="spinner-border text-primary" role="status" />
          </div>
        ) : (
          <>
            {pinned.length > 0 && (
              <>
                <h6 className="text-muted text-uppercase mb-2">Pinned</h6>
                <div className="row g-3 mb-4">
                  {pinned.map((note) => (
                    <div key={note.id} className="col-md-4 col-lg-3">
                      <NoteCard
                        note={note}
                        onEdit={(noteData) => {
                          setEditing(noteData);
                          setShowModal(true);
                        }}
                        onDelete={deleteNote}
                        onTogglePin={togglePin}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            <h6 className="text-muted text-uppercase mb-2">Others</h6>
            {others.length === 0 ? (
              <p className="text-muted">
                Chưa có ghi chú nào. Hãy tạo ghi chú đầu tiên!
              </p>
            ) : (
              <div className="row g-3">
                {others.map((note) => (
                  <div key={note.id} className="col-md-4 col-lg-3">
                    <NoteCard
                      note={note}
                      onEdit={(noteData) => {
                        setEditing(noteData);
                        setShowModal(true);
                      }}
                      onDelete={deleteNote}
                      onTogglePin={togglePin}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      {/* Floating add button */}
      <button
        type="button"
        className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center shadow-lg"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          fontSize: "24px",
        }}
        onClick={() => {
          setEditing(null);
          setShowModal(true);
        }}
      >
        <i className="bi bi-plus-lg" />
      </button>

      <NoteModal
        show={showModal}
        initialNote={editing}
        onClose={() => {
          setShowModal(false);
          setEditing(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}

export default Home;
