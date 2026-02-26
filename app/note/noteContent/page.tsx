'use client'

import { Tabs } from "@chakra-ui/react";

import {Note} from '../page';

interface NotesListProps {
  notes: Note[]
}

export default function NoteContent({ notes }: NotesListProps) {

  return (
    <Tabs.Root defaultValue="default" 
      unstyled
      border='2px solid grey'
      boxShadow='lg'
      w='70%'
      h='571px'
      mt={6}
      display='flex'
      flexDirection='row'
      justifyContent='space-between'
      alignItems='center'
    >

      <Tabs.List
        borderRight='2px solid grey'
        w='30%'
        h='full'
        display='flex'
        flexDirection='column'
        overflowY='scroll'
      >
        <Tabs.Trigger value="default">
        </Tabs.Trigger>

        {notes && notes.map(note => (
          <Tabs.Trigger value={note.title}
            borderBottom='1px solid grey'
            textAlign='left'
            p={2}
            fontSize='16px'
            color='grey'
            key={note._id}
          >
            {note.title}
          </Tabs.Trigger>
        ))}
        
      </Tabs.List>
      
      <Tabs.ContentGroup
        w='70%'
        h='full'
        overflowY='scroll'
      >

        <Tabs.Content 
          value="default" 
          p={2}
          opacity='60%'
          color='grey'
          fontWeight='bold'
          display='flex'
          justifyContent='center'
          paddingTop='48%'
        >
          Click a note to start!
        </Tabs.Content>

        {notes && notes.map(note => (
          <Tabs.Content value={note.title} key={note._id} p={2}>
            {note.content}
          </Tabs.Content>
        ))}

      </Tabs.ContentGroup>
    
    </Tabs.Root>
  );
}