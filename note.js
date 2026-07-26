
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const saveNoteBtn = document.getElementById('saveNoteBtn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const notesContainer = document.getElementById('notesContainer');


let notes = JSON.parse(localStorage.getItem('my_notepad_notes')) || [];


saveNoteBtn.addEventListener('click', () => {
  const title = noteTitle.value.trim();
  const content = noteContent.value.trim();

  if (!title || !content) {
    alert('Please fill in both title and content!');
    return;
  }

  const newNote = {
    id: Date.now(),
    title: title,
    content: content
  };

  notes.push(newNote);
  localStorage.setItem('my_notepad_notes', JSON.stringify(notes));

  noteTitle.value = '';
  noteContent.value = '';

  displayNotes(notes);
});


function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  localStorage.setItem('my_notepad_notes', JSON.stringify(notes));
  displayNotes(notes);
}


function displayNotes(notesArray) {
  notesContainer.innerHTML = '';

  if (notesArray.length === 0) {
    notesContainer.innerHTML = '<p class="empty-msg">No notes saved yet.</p>';
    return;
  }

  notesArray.forEach(note => {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note-item';
    noteDiv.innerHTML = `
      <div class="note-header">
        <h3>${escapeHtml(note.title)}</h3>
        <button class="delete-btn" onclick="deleteNote(${note.id})">Delete</button>
      </div>
      <div class="note-body">${escapeHtml(note.content)}</div>
    `;
    notesContainer.appendChild(noteDiv);
  });
}


searchBtn.addEventListener('click', () => {
  const query = searchInput.value.trim().toLowerCase();
  notesContainer.innerHTML = '';

  if (!query) {
    displayNotes(notes);
    return;
  }

  let matchesFound = 0;

  notes.forEach(note => {
    const lines = note.content.split('\n');

    lines.forEach((line, index) => {
      if (line.toLowerCase().includes(query)) {
        matchesFound++;

        
        const startIndex = Math.max(0, index - 2);
        const endIndex = Math.min(lines.length - 1, index + 2);

        
        const contextLines = lines.slice(startIndex, endIndex + 1);

        
        let contextText = contextLines.join('\n');
        contextText = escapeHtml(contextText);
        
        const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
        contextText = contextText.replace(regex, '<mark class="highlight">$1</mark>');

        
        const card = document.createElement('div');
        card.className = 'note-item';
        card.innerHTML = `
          <div class="note-header">
            <h3>${escapeHtml(note.title)} <small>(Matched at Line ${index + 1})</small></h3>
          </div>
          <div class="note-body">${contextText}</div>
        `;
        notesContainer.appendChild(card);
      }
    });
  });

  if (matchesFound === 0) {
    notesContainer.innerHTML = '<p class="empty-msg">No matching results found in your notes.</p>';
  }
});


clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  displayNotes(notes);
});


function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}


displayNotes(notes);