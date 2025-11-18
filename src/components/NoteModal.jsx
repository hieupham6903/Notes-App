import PropTypes from "prop-types";
import { startTransition, useEffect, useState } from "react";

const emptyNote = {
  title: "",
  content: "",
  tags: "",
};

function NoteModal({ show, onClose, onSave, initialNote }) {
  const [form, setForm] = useState(emptyNote);

  useEffect(() => {
    if (!show) return;
    startTransition(() => {
      if (initialNote) {
        setForm({
          title: initialNote.title,
          content: initialNote.content,
          tags: initialNote.tags?.join(" ") ?? "",
        });
      } else {
        setForm(emptyNote);
      }
    });
  }, [initialNote, show]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim() === "" || form.title.trim() === null) {
      alert("Title is required");
      return;
    }
    if (form.content.trim() === "" || form.content.trim() === null) {
      alert("Content is required");
      return;
    }
    if (form.tags.trim() === "" || form.tags.trim() === null) {
      alert("Tags is required");
      return;
    }

    const tags = form.tags
      .split(/[\s#]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      await onSave({
        ...initialNote,
        title: form.title.trim(),
        content: form.content.trim(),
        tags,
      });
      onClose();
    } catch (err) {
      alert("Không thể lưu ghi chú, vui lòng thử lại!");
      console.error(err);
    }
  };

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg">
          <form onSubmit={handleSubmit}>
            <div className="modal-header border-0 pb-0">
              <h5 className="modal-title fw-semibold">
                {initialNote ? "Edit note" : "Add note"}
              </h5>
              <button
                type="button"
                className="btn btn-ghost p-0 border-0"
                aria-label="Close"
                onClick={onClose}
              >
                <i className="bi bi-x-lg" />
              </button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label text-uppercase small text-muted">
                  Title
                </label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-uppercase small text-muted">
                  Content
                </label>
                <textarea
                  className="form-control"
                  rows="6"
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label text-uppercase small text-muted">
                  Tags
                </label>
                <div className="d-flex gap-2">
                  <input
                    type="text"
                    className="form-control"
                    name="tags"
                    placeholder="Add tags"
                    value={form.tags}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                    onClick={() =>
                      setForm((prev) =>
                        prev.tags.trim().endsWith(" ")
                          ? prev
                          : { ...prev, tags: `${prev.tags} `.trimEnd() + " " }
                      )
                    }
                  >
                    <i className="bi bi-plus-lg" />
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-footer border-0">
              <button type="submit" className="btn btn-primary w-100">
                {initialNote ? "Update" : "Add"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

NoteModal.propTypes = {
  show: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
  initialNote: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    content: PropTypes.string,
    tags: PropTypes.arrayOf(PropTypes.string),
  }),
};

NoteModal.defaultProps = {
  initialNote: null,
};

export default NoteModal;
