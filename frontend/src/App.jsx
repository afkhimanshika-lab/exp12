import { useEffect, useState } from "react";
import "./App.css";

function App() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

    const getNotes = async () => {
        try {
            const response = await fetch(`${API}/notes`);
            const data = await response.json();
            setNotes(data);
        } catch (error) {
            console.log("Error fetching notes:", error);
        }
    };

    useEffect(() => {
        getNotes();
    }, []);

    const addNote = async (e) => {
        e.preventDefault();

        if (!title.trim() || !content.trim()) {
            alert("Please enter both title and content");
            return;
        }

        try {
            const response = await fetch(`${API}/notes`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ title, content })
            });

            if (!response.ok) {
                throw new Error("Could not save note");
            }

            setTitle("");
            setContent("");
            getNotes();
        } catch (error) {
            alert("Unable to add note. Check the backend.");
        }
    };

    return (
        <div className="container">
            <h1>My Notes</h1>
            <p className="subtitle">Write and save your thoughts</p>

            <form onSubmit={addNote}>
                <input
                    type="text"
                    placeholder="Enter note title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <textarea
                    placeholder="Write your note here"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button type="submit">Add Note</button>
            </form>

            <h2>Saved Notes</h2>

            <div className="notes">
                {notes.map((note) => (
                    <div className="note" key={note._id}>
                        <h3>{note.title}</h3>
                        <p>{note.content}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;