'use client'

import { useEffect, useState } from "react"
import CreateNote from './createNote/page';
import NoteContent from './noteContent/page';

export interface Note {
  _id: number;
  title: string;
  content: string;
}

export default function Note() {

  const [notes, setNotes] = useState<Note[]>([])

  const FetchNotes = async () => {
    try {
      const response = await fetch("https://notes-app-backend-2e7q.onrender.com/notes");

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      setNotes(data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  };

  useEffect(() => {
    FetchNotes();
  }, []);

  return (
    <div className='flex flex-row gap-2 justify-between items-center'>
      
      <CreateNote setNotes={setNotes} />

      <NoteContent notes={notes}/>

    </div>
  );
}