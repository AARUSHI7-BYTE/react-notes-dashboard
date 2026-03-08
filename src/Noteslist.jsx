import React, { useContext } from "react";
import { NotesContext } from "./Notescontext";

function NotesList() {
  const { notes, selected, setSelected } = useContext(NotesContext);

  return (
    <ul>
      {notes.map((note, index) => (
        <li
          key={index}
          onClick={() => setSelected(index)}
          style={{
            cursor: "pointer",
            backgroundColor: selected === index ? "yellow" : "white",
            margin: "5px",
            padding: "5px"
          }}
        >
          {note}
        </li>
      ))}
    </ul>
  );
}

export default NotesList;