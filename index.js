const notesJson = localStorage.getItem('notes')
const notes = JSON.parse(notesJson)
const notesContainer = document.querySelector('.notes-container')
const categoryFilter = document.querySelector('#categoryFilter')

function renderNotes(){
    notes.forEach(createAndInsertNoteCard);
}

function createAndInsertNoteCard(note) {
    const noteCard = document.createElement('div');
    noteCard.classList.add('note-card');

    const noteBody = document.createElement('p');
    noteBody.innerText = note.body;   


    const noteCategory = document.createElement('p');
    noteCategory.classList.add('cat');
    noteCategory.innerText = note.category;

    noteCard.appendChild(noteBody);
    noteCard.appendChild(noteCategory);

    notesContainer.appendChild(noteCard);
}


renderNotes();