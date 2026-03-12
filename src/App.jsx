import { useEffect, useState } from "react";
import NewNote from "./Components/NewNote";
import SideBar from "./Components/Sidebar";
import Note from "./Components/Note";

export default function App() {
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("notes");
        return saved ? JSON.parse(saved) : [];
    });
    const [selectedId, setSelectedId] = useState(null);

    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    function handleAddNote({title, description}){
        const newNote = {
            id: Math.random(),
            title: title,
            description: description,
            date: new Date()
        }
        setNotes(prevNotes => [
            ...prevNotes, newNote
        ]);
    }
    const selectedNote= notes.find(note => note.id === selectedId) || null;
    function handleSelectNote(id){
        setSelectedId(id);
        notes.find(note => note.id === selectedId)
    }
    
    return<div className="gap-8 min-h-screen flex flex-col md:flex-row">
    <SideBar notes={notes} handleSelect={handleSelectNote}  setSelectedId={setSelectedId}/>
    <main>
        { selectedNote ? (
            <Note note={selectedNote}/>
        ): (<NewNote onAdd={handleAddNote} />) }
    </main>
    
    </div>
}