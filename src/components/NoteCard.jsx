import PropTypes from "prop-types";

function NoteCard({ note, onEdit, onDelete, onTogglePin }) {
  return (
    <div className="card shadow-sm h-100">
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <h5 className="card-title mb-1">{note.title}</h5>
            <small className="text-muted">{note.date}</small>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${
              note.pinned ? "btn-primary" : "btn-outline-secondary"
            }`}
            onClick={() => onTogglePin(note.id)}
            title={note.pinned ? "Bỏ ghim" : "Ghim ghi chú"}
          >
            <i className="bi bi-pin-angle" />
          </button>
        </div>
        <p className="card-text flex-grow-1">{note.content}</p>
        {note.tags?.length > 0 && (
          <div className="mb-2">
            {note.tags.map((tag) => (
              <span key={tag} className="badge text-bg-light me-1">
                #{tag}
              </span>
            ))}
          </div>
        )}
        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-secondary"
            onClick={() => onEdit(note)}
          >
            <i className="bi bi-pencil" />
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(note.id)}
          >
            <i className="bi bi-trash" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default NoteCard;
