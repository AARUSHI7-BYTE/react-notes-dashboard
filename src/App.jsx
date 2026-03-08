import { useState, useEffect, useRef, useMemo } from "react";
import { NotesContext } from "./Notescontext";
import NotesList from "./Noteslist";

function App() {

  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState(null);

  const inputRef = useRef(null);


  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes"));
    if (storedNotes) {
      setNotes(storedNotes);
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);


  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const addNote = () => {
    if (input.trim() === "") return;

    setNotes([...notes, input]);
    setInput("");
  };

  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <NotesContext.Provider value={{ notes, setSelected, selected }}>
      <div style={{ padding: "20px" }}>
        <h2>Notes Dashboard</h2>

        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a note"
        />

        <button onClick={addNote}>Add Note</button>

        <h4>Total Notes: {totalNotes}</h4>

        <NotesList />
      </div>
    </NotesContext.Provider>
  );
}

export default App;