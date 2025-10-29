/**
 * Library Page Script
 * Handles standalone library page
 * @module library
 */

import { StateManager } from '../state/stateManager.js';
import { createBookCard } from '../components/bookCard.js';
import { showToast } from '../components/toast.js';
import { showModal } from '../components/modal.js';
import { getElement } from '../utils/dom.js';
import { initTheme, setupThemeToggle } from '../utils/theme.js';

// Initialize state
const state = new StateManager();

// Get elements
const libraryContainer = getElement('library-results');
const countBadge = getElement('library-count');

/**
 * Render library
 */
function renderLibrary() {
  const stateData = state.getState();
  const count = state.getLibraryCount();
  
  // Update count badge
  if (countBadge) {
    countBadge.textContent = count;
  }

  if (count === 0) {
    libraryContainer.innerHTML = `
      <div class="results__message results__message--empty">
        <p>Your library is empty.</p>
        <p>Start searching to add books!</p>
        <a href="../index.html" class="btn btn--primary">
          Go to Search
        </a>
      </div>
    `;
    return;
  }

  // Get filtered books
  let books = stateData.library;
  if (currentFilter) {
    books = state.searchInLibrary(currentFilter);
  }

  // Show filtered count
  if (currentFilter && books.length === 0) {
    libraryContainer.innerHTML = `
      <div class="results__message">
        <p>No books found matching "${currentFilter}"</p>
      </div>
    `;
    return;
  }

  // Create grid
  const grid = document.createElement('div');
  grid.className = 'results-grid';

  books.forEach(book => {
    const card = createBookCard(book, {
      showAddButton: false,
      showCopyButton: true,
      showEditButton: true,
      showDeleteButton: true,
      showNotesButton: true,
      isInLibrary: true
    });
    
    // Attach click handler
    card.addEventListener('click', (e) => {
      const action = e.target.dataset.action;
      if (action) {
        handleAction(action, book.id, card);
      }
    });
    
    grid.appendChild(card);
  });

  libraryContainer.innerHTML = '';
  libraryContainer.appendChild(grid);
}

/**
 * Handle action clicks
 */
async function handleAction(action, bookId, card) {
  const book = state.getBook(bookId);
  if (!book) return;

  switch (action) {
    case 'copy':
      await copyBookDetails(book);
      break;
    case 'edit':
      editBook(book);
      break;
    case 'notes':
      editNotes(book);
      break;
    case 'delete':
      deleteBook(book);
      break;
  }
}

/**
 * Copy book details
 */
async function copyBookDetails(book) {
  const text = `${book.title} | ${book.author} | ${book.isbn || 'N/A'} | Added: ${new Date(book.dateAdded).toLocaleDateString()}`;
  
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copied to clipboard!', 'success');
  } catch (error) {
    console.error('Copy failed:', error);
    showToast('Failed to copy', 'error');
  }
}

/**
 * Edit book
 */
function editBook(book) {
  const content = `
    <form class="modal-form" id="edit-form">
      <div class="form-group">
        <label class="form-group__label" for="edit-title">Title</label>
        <input class="form-group__input" type="text" id="edit-title" name="title" value="${book.title}" required>
      </div>
      <div class="form-group">
        <label class="form-group__label" for="edit-author">Author</label>
        <input class="form-group__input" type="text" id="edit-author" name="author" value="${book.author}" required>
      </div>
      <div class="form-group">
        <label class="form-group__label" for="edit-isbn">ISBN</label>
        <input class="form-group__input" type="text" id="edit-isbn" name="isbn" value="${book.isbn}">
      </div>
    </form>
  `;

  const footer = `
    <button type="button" class="btn btn--primary" onclick="document.getElementById('edit-form').requestSubmit()">
      Save
    </button>
    <button type="button" class="btn btn--ghost" onclick="document.querySelector('.modal-overlay').click()">
      Cancel
    </button>
  `;

  showModal({
    title: 'Edit Book',
    content,
    footer,
    onClose: null
  });

  const form = document.getElementById('edit-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    state.updateBook(book.id, {
      title: formData.get('title'),
      author: formData.get('author'),
      isbn: formData.get('isbn')
    });
    
    showToast('Book updated', 'success');
    document.querySelector('.modal-overlay').click();
    renderLibrary();
  });
}

/**
 * Edit notes
 */
function editNotes(book) {
  const content = `
    <form class="modal-form" id="notes-form">
      <div class="form-group">
        <label class="form-group__label" for="edit-notes">Notes</label>
        <textarea class="form-group__textarea" id="edit-notes" name="notes" rows="6">${book.notes || ''}</textarea>
      </div>
    </form>
  `;

  const footer = `
    <button type="button" class="btn btn--primary" onclick="document.getElementById('notes-form').requestSubmit()">
      Save
    </button>
    <button type="button" class="btn btn--ghost" onclick="document.querySelector('.modal-overlay').click()">
      Cancel
    </button>
  `;

  showModal({
    title: 'Edit Notes',
    content,
    footer
  });

  const form = document.getElementById('notes-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    state.updateBook(book.id, { notes: formData.get('notes') });
    showToast('Notes saved', 'success');
    document.querySelector('.modal-overlay').click();
    renderLibrary();
  });
}

/**
 * Delete book
 */
function deleteBook(book) {
  const content = `
    <p>Are you sure you want to remove <strong>${book.title}</strong> from your library?</p>
    <p class="text-muted">This action cannot be undone.</p>
  `;

  const footer = `
    <button type="button" class="btn btn--danger" onclick="confirmDelete('${book.id}')">
      Delete
    </button>
    <button type="button" class="btn btn--ghost" onclick="document.querySelector('.modal-overlay').click()">
      Cancel
    </button>
  `;

  showModal({
    title: 'Confirm Delete',
    content,
    footer
  });
}

/**
 * Confirm delete
 */
window.confirmDelete = function(bookId) {
  state.removeBook(bookId);
  showToast('Book removed from library', 'success');
  document.querySelector('.modal-overlay')?.click();
  renderLibrary();
};

// Current filter and sort state
let currentFilter = '';
let currentSort = 'recent';

/**
 * Setup controls
 */
function setupControls() {
  const searchInput = document.getElementById('search-library');
  const sortSelect = document.getElementById('sort-library');
  const exportBtn = document.getElementById('export-library');

  // Search handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentFilter = e.target.value;
      renderLibrary();
    });
  }

  // Sort handler
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      state.sortLibrary(currentSort);
      renderLibrary();
    });
  }

  // Export handler
  if (exportBtn) {
    exportBtn.addEventListener('click', () => {
      try {
        state.exportLibrary();
        showToast('Library exported successfully!', 'success');
      } catch (error) {
        showToast('Failed to export library', 'error');
      }
    });
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  console.log('Library page loading...');
  
  // Initialize theme
  initTheme();
  setupThemeToggle();
  
  // Sort library
  state.sortLibrary(currentSort);
  
  setupControls();
  renderLibrary();
  console.log('Library page loaded');
});
