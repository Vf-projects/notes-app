'use client'

import {useState} from 'react'

import { Box, Input, Button, Textarea, Text } from "@chakra-ui/react";  
import {Note} from '../page';

interface PostNoteProps {
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>
}

export default function CreateNote({ setNotes }: PostNoteProps) {

  const [noteTitle, setNoteTitle] = useState<string>('')
  const [noteContent, setNoteContent] = useState<string>('')
  const [error, setError] = useState<boolean>(false)
  const [notError, setNotError] = useState<string>('')

  const PostNotes = async () => {
    try {
      const response = await fetch("https://notes-app-backend-2e7q.onrender.com/notes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: noteTitle,
          content: noteContent,
        }),
      });

      const data = await response.json();

      setNotes(prevNotes => [...prevNotes, data])
      setNotError('note added successfully😊')
      setTimeout(() => {
        setNotError('')
      }, 5000)
      
      setNoteTitle('')
      setNoteContent('')
    } catch (error) {
      console.error("Error posting note:", error);
      setError(true)
      setNotError('error adding note😒')
      setTimeout(() => {
        setNotError('')
      }, 5000)
    }
  };

  const AddNote = () => {
    if(noteTitle.trim() === '' || noteContent.trim() === ''){
      alert('pls enter all details')
    }
    
    PostNotes();
  }

  return (
    <Box
      border='2px solid grey'
      boxShadow='lg'
      w='30%'
      h='auto'
      p={4}
      mt={6}
    >

      <Box

      >
        { 
          error ?
            <Text 
              color='red' 
              fontSize='16px'

            >
              {notError}
            </Text> 

          : !error ? 
              <Text 
                color='green' 
                fontSize='16px'
                
              >
                {notError}
              </Text>

          :
            <Text></Text>
        }
      </Box>
      
      <Input 
        type='text'
        value={noteTitle}
        placeholder='Enter Name...'
        onChange={(e) => {
          e.preventDefault();
          setNoteTitle(e.target.value)
        }}
        mt={4}
      />
      
      <Textarea
        name='message'
        value={noteContent}
        placeholder='Enter Content...'
        onChange={(e) => {
          e.preventDefault();
          setNoteContent(e.target.value)
        }}
        h='400px'
        mt={4}
      />

      <Button
        onClick={AddNote}
        mt={4}
        w='100%'
      >
        Add Note
      </Button>

    </Box>
  );
}