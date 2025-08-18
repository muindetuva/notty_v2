// Check if there are existing notes in local sotrage and set notes array to that, if not, an empty array is okay
let notes = JSON.parse(localStorage.getItem('notes')) || [] ;
// let notes = []
// const fetchedNotesJson = localStorage.getItem('notes'); 
// const fetchNotes = JSON.parse(fetchedNotesJson);


// if (fetchNotes != null){
//     notes = fetchNotes
// }


// notes = [{"body": "Bla bla bla", "category": "random"}, {"body": "bla bla", "category": "life"}]
const addNoteForm = document.querySelector('#note-form');
const categoryInput = document.querySelector('#category');
const noteInput = document.querySelector('#note');



addNoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Add the note to our array.
    const noteObject = {"category": categoryInput.value, "body": noteInput.value};

    notes.unshift(noteObject);
    console.log(notes)

    // Store notes
    localStorage.setItem('notes', JSON.stringify(notes))



    // Clear form input
    categoryInput.value = "";
    noteInput.value = "";
})

