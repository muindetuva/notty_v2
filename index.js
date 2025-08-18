const notesJson = localStorage.getItem('notes')
const notes = JSON.parse(notesJson)
const notesContainer = document.querySelector('.notes-container')
const categoryFilter = document.querySelector('#categoryFilter')

function renderNotes(){
    notesContainer.innerHTML = '';

    // if selected filter is all show all notes, if something else show only relevant notes
    const selectedCategory = categoryFilter.value;

    let filteredNotes = notes.filter((note) => {
        if (selectedCategory === 'all') {
            return true;
        } else {
            return note.category === selectedCategory
        }
    })

    console.log('filteredNotes', filteredNotes);
    
    filteredNotes.forEach((note) => {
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
    });
}

function populateCategories(){
    // Extract the categories from the stored notes
    console.log(notes);
    // Categories should be unique
    const categories = notes.map((note) => {
        return note.category;
    })

    console.log(categories)

    let uniqueCategories = new Set(categories);
    console.log(uniqueCategories)

    // Loop through the categories and insert them into the catgery filterSelect
    uniqueCategories.forEach((category) => {
        // Inject to the html page
        const option = document.createElement('option');
        option.value = category;
        option.innerText = category;
        categoryFilter.appendChild(option);
    })
}

categoryFilter.addEventListener('change', renderNotes)

renderNotes();
populateCategories();