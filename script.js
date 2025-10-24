let notes = JSON.parse(localStorage.getItem('dailyNotes')) || [];

// Add a new note
function addNote() {
  const date = document.getElementById('noteDate').value;
  const text = document.getElementById('noteText').value.trim();

  if (!date || !text) {
    alert('Please select a date and enter some text.');
    return;
  }

  notes.push({ date, text });
  localStorage.setItem('dailyNotes', JSON.stringify(notes));

  document.getElementById('noteText').value = '';
  displayNotes();
}

// Display all notes
function displayNotes() {
  const container = document.getElementById('notesList');
  container.innerHTML = '';

  if (notes.length === 0) {
    container.innerHTML = '<p>No notes yet!</p>';
    return;
  }

  notes.forEach((note, index) => {
    const div = document.createElement('div');
    div.classList.add('note');

    div.innerHTML = `
      <p><b>${note.date}</b></p>
      <p>${note.text}</p>
      <button onclick="deleteNote(${index})">Delete</button>
    `;

    container.appendChild(div);
  });
}

// Delete a note
function deleteNote(index) {
  if (confirm('Delete this note?')) {
    notes.splice(index, 1);
    localStorage.setItem('dailyNotes', JSON.stringify(notes));
    displayNotes();
  }
}

// Show saved notes on page load
displayNotes();
