import React, { useContext } from "react";
import noteContext from "./context/notes/noteContext";

const NoteItem = (props) => {
  const context = useContext(noteContext);
  const { deleteNote } = context;
  const { note, updateNote } = props;

  return (
    <div className="col-12 col-sm-6 col-md-6 col-lg-4 mb-4">
      {/* ⬆️ CHANGED: made cards take more space 
          - col-md-6 means 2 cards per row on medium screens
          - col-lg-4 means 3 cards per row on large screens
          (Previously col-lg-3 = 4 cards per row, so they were narrow)
      */}
      <div
        className="card shadow rounded-4 border-0 h-100"
        style={{
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          minWidth: "300px", // ⬅️ Ensures card doesn't get too small
        }}
      >
        <div className="card-body d-flex flex-column justify-content-between">
          {/* Header: Title + Actions */}
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5
              className="card-title text-dark fw-bold mb-0"
              style={{ wordBreak: "break-word" }}
            >
              {note.title}
            </h5>
            <div className="d-flex">
              <i
                className="fas fa-edit text-success mx-2"
                title="Edit"
                onClick={() => updateNote(note)}
                style={{ cursor: "pointer", fontSize: "1.2rem" }}
              ></i>
              <i
                className="fas fa-trash text-danger mx-2"
                title="Delete"
                onClick={() => deleteNote(note._id)}
                style={{ cursor: "pointer", fontSize: "1.2rem" }}
              ></i>
            </div>
          </div>

          {/* Description */}
          <p
            className="card-text text-secondary mt-1 mb-2"
            style={{
              flexGrow: 1,
              wordBreak: "break-word",
              whiteSpace: "normal",
              lineHeight: "1.5",
              fontSize: "0.95rem",
            }}
          >
            {note.desc}
          </p>

          {/* Tag */}
          {note.tag && (
            <span
              className="badge bg-primary align-self-start px-3 py-2"
              style={{
                fontSize: "0.8rem",
                borderRadius: "8px",
                wordBreak: "keep-all",
              }}
            >
              #{note.tag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteItem;
