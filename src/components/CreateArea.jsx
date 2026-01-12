import React, { useState, useRef } from "react";
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';

function CreateArea(props) {
  const [note, setNote] = useState({
    title: "",
    content: ""
  });
  const [click, setClick] = useState(false);

  const contentRef = useRef(null); // Ref for the textarea

  function handleContent() {
    setClick(true);
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setNote(prevNote => {
      return {
        ...prevNote,
        [name]: value
      };
    });
  }

  function submitNote(event) {
    props.onAdd(note);
    setNote({
      title: "",
      content: ""
    });
    event.preventDefault();
  }

  return (
    <div>
      <form className="create-note">
        {
          click && (
            <input
            name="title"
            onChange={handleChange}
            value={note.title}
            placeholder="Title"
            onKeyDown={(e) => {
              if(e.key === "Enter") {
                e.preventDefault();
                contentRef.current.focus(); // move focus
              }
            }}
            /> 
          )
        } 
        <textarea
          name="content"
          onChange={handleChange}
          onClick={handleContent}
          value={note.content}
          placeholder="Take a note..."
          rows={click ? 3 : 1}
        />
        <Zoom in={click}>
        <Fab onClick={submitNote}>
          <AddIcon />
        </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
