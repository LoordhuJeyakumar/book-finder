/**
 * Main Application
 * Orchestrates all components and manages views
 * @module app
 */

import { StateManager } from './state/stateManager.js';
import { BookService } from './api/bookService.js';
import { createBookCard } from './components/bookCard.js';
import { showModal } from './components/modal.js';
import { showToast, showError, showSuccess, showInfo } from './components/toast.js';
import { debounce, formatBookDetails } from './utils/helpers.js';
import { getElement } from './utils/dom.js';
import { CONFIG, ERROR_MESSAGES, SUCCESS_MESSAGES, VIEWS } from './utils/constants.js';

export class App {
  constructor() {
    // Initialize services
    this.state = new StateManager();
    this.bookService = new BookService();
    
    // Initialize
    this.init();
  }

  /**
   * Initialize application
   */
  init() {
    console.log('Initializing app...');
    
    // Set up views
    this.setupViews();
    
    // Set up search
    this.setupSearch();
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Subscribe to state changes
    this.state.subscribe(() => this.render());
    
    // Initial render
    this.render();
    
    console.log('App initialized');
  }

  /**
   * Set up view switching
   */
  setupViews() {
    const navButtons = document.querySelectorAll('.nav__link');
    
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const view = btn.dataset.view;
        this.switchView(view);
      });
    });
  }

  /**
   * Set up search functionality
   */
  setupSearch() {
    const searchInput = getElement('search-input');
    const searchButton = getElement('search-button');

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        this.performSearch();
      }
    });

    searchButton.addEventListener('click', () => {
      this.performSearch();
    });

    // Debounced search as user types (optional)
    // searchInput.addEventListener('input', () => this.search());
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Handle click events on results
    document.addEventListener('click', (e) => {
      const action = e.target.dataset.action;
      if (!action) return;

      const card = e.target.closest('.book-card');
      if (!card) return;

      const bookId = card.dataset.bookId;
      const currentView = this.state.getState().currentView;

      switch (action) {
        case 'add':
          this.addBookToLibrary(bookId);
          break;
        case 'copy':
          this.copyBookDetails(bookId);
          break;
        case 'edit':
          this.editBook(bookId);
          break;
        case 'delete':
          this.deleteBook(bookId);
          break;
        case 'notes':
          this.editNotes(bookId);
          break;
      }
    });

    // Handle modal form submissions
    document.addEventListener('submit', (e) => {
      if (e.target.classList.contains('modal-form')) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const type = e.target.dataset.formType;
        
        if (type === 'edit') {
          this.saveBookEdit(formData);
        } else if (type === 'notes') {
          this.saveNotes(formData);
        }
      }
    });
  }

  /**
   * Perform search
   */
  async performSearch() {
    const searchInput = getElement('search-input');
    const query = searchInput.value.trim();

    if (!query) {
      showError('Please enter a search query');
      return;
    }

    this.state.setLoading(true);
    this.state.setError(null);

    try {
      console.log('Searching for:', query);
      const books = await this.bookService.search(query);
      console.log('Found books:', books);
      
      this.state.setState({ 
        searchResults: books,
        searchQuery: query,
        isLoading: false 
      });
      
      if (books.length === 0) {
        showToast('No books found. Try different keywords.', 'info');
      }
    } catch (error) {
      console.error('Search error:', error);
      this.state.setState({ 
        searchResults: [],
        isLoading: false 
      });
      showError(error.message || ERROR_MESSAGES.SEARCH_FAILED);
    }
  }

  /**
   * Add book to library
   * @param {string} bookId - Book ID
   */
  addBookToLibrary(bookId) {
    const state = this.state.getState();
    const book = state.searchResults.find(b => b.id === bookId);
    
    if (!book) return;

    const added = this.state.addBook(book);
    if (added) {
      showSuccess(SUCCESS_MESSAGES.BOOK_ADDED);
      // Re-render to update button states
      this.renderSearchResults();
    } else {
      showInfo('Book already in library');
    }
  }

  /**
   * Copy book details to clipboard
   * @param {string} bookId - Book ID
   */
  async copyBookDetails(bookId) {
    const state = this.state.getState();
    const book = state.currentView === VIEWS.LIBRARY 
      ? state.library.find(b => b.id === bookId)
      : state.searchResults.find(b => b.id === bookId);
    
    if (!book) return;

    const text = formatBookDetails(book);

    try {
      await navigator.clipboard.writeText(text);
      showSuccess(SUCCESS_MESSAGES.COPIED_TO_CLIPBOARD);
    } catch (error) {
      console.error('Copy failed:', error);
      // Fallback: select text in a temporary element
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showSuccess(SUCCESS_MESSAGES.COPIED_TO_CLIPBOARD);
    }
  }

  /**
   * Edit book
   * @param {string} bookId - Book ID
   */
  editBook(bookId) {
    const book = this.state.getBook(bookId);
    if (!book) return;

    const content = `
      <form class="modal-form" data-form-type="edit" data-book-id="${bookId}">
        <div class="form-group">
          <label class="form-group__label" for="edit-title">Title</label>
          <input 
            class="form-group__input" 
            type="text" 
            id="edit-title" 
            name="title" 
            value="${book.title}" 
            required
          >
        </div>
        <div class="form-group">
          <label class="form-group__label" for="edit-author">Author</label>
          <input 
            class="form-group__input" 
            type="text" 
            id="edit-author" 
            name="author" 
            value="${book.author}" 
            required
          >
        </div>
        <div class="form-group">
          <label class="form-group__label" for="edit-isbn">ISBN</label>
          <input 
            class="form-group__input" 
            type="text" 
            id="edit-isbn" 
            name="isbn" 
            value="${book.isbn}"
          >
        </div>
      </form>
    `;

    const footer = `
      <button type="button" class="btn btn--primary" onclick="this.closest('.modal').querySelector('form').requestSubmit()">
        Save
      </button>
      <button type="button" class="btn btn--ghost" onclick="this.closest('.modal-overlay').click()">
        Cancel
      </button>
    `;

    showModal({
      title: 'Edit Book',
      content,
      footer,
      onClose: () => {}
    });
  }

  /**
   * Save book edit
   * @param {FormData} formData - Form data
   */
  saveBookEdit(formData) {
    const bookId = document.querySelector('.modal-form').dataset.bookId;
    const updates = {
      title: formData.get('title'),
      author: formData.get('author'),
      isbn: formData.get('isbn')
    };

    this.state.updateBook(bookId, updates);
    showSuccess(SUCCESS_MESSAGES.BOOK_UPDATED);
    
    // Close modal
    document.querySelector('.modal-overlay')?.click();
  }

  /**
   * Edit notes
   * @param {string} bookId - Book ID
   */
  editNotes(bookId) {
    const book = this.state.getBook(bookId);
    if (!book) return;

    const content = `
      <form class="modal-form" data-form-type="notes" data-book-id="${bookId}">
        <div class="form-group">
          <label class="form-group__label" for="edit-notes">Notes</label>
          <textarea 
            class="form-group__textarea" 
            id="edit-notes" 
            name="notes" 
            rows="6"
            placeholder="Add your notes about this book..."
          >${book.notes || ''}</textarea>
        </div>
      </form>
    `;

    const footer = `
      <button type="button" class="btn btn--primary" onclick="this.closest('.modal').querySelector('form').requestSubmit()">
        Save
      </button>
      <button type="button" class="btn btn--ghost" onclick="this.closest('.modal-overlay').click()">
        Cancel
      </button>
    `;

    showModal({
      title: 'Edit Notes',
      content,
      footer,
      onClose: () => {}
    });
  }

  /**
   * Save notes
   * @param {FormData} formData - Form data
   */
  saveNotes(formData) {
    const bookId = document.querySelector('.modal-form').dataset.bookId;
    const notes = formData.get('notes');

    this.state.updateBook(bookId, { notes });
    showSuccess(SUCCESS_MESSAGES.NOTES_SAVED);
    
    // Close modal
    document.querySelector('.modal-overlay')?.click();
  }

  /**
   * Delete book
   * @param {string} bookId - Book ID
   */
  deleteBook(bookId) {
    const book = this.state.getBook(bookId);
    if (!book) return;

    const content = `
      <p>Are you sure you want to remove <strong>${book.title}</strong> from your library?</p>
      <p class="text-muted">This action cannot be undone.</p>
    `;

    const footer = `
      <button type="button" class="btn btn--danger" onclick="window.app.confirmDelete('${bookId}')">
        Delete
      </button>
      <button type="button" class="btn btn--ghost" onclick="this.closest('.modal-overlay').click()">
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
   * Confirm delete (called from modal)
   * @param {string} bookId - Book ID
   */
  confirmDelete(bookId) {
    this.state.removeBook(bookId);
    showSuccess(SUCCESS_MESSAGES.BOOK_DELETED);
    
    // Close modal
    document.querySelector('.modal-overlay')?.click();
  }

  /**
   * Switch between views
   * @param {string} viewName - View name
   */
  switchView(viewName) {
    this.state.setState({ currentView: viewName });

    // Update nav buttons
    document.querySelectorAll('.nav__link').forEach(btn => {
      btn.classList.remove('nav__link--active');
      if (btn.dataset.view === viewName) {
        btn.classList.add('nav__link--active');
      }
    });

    // Update view visibility
    document.querySelectorAll('.view').forEach(view => {
      view.classList.remove('view--active');
      if (view.id === `${viewName}-view`) {
        view.classList.add('view--active');
      }
    });
  }

  /**
   * Render based on current state
   */
  render() {
    const state = this.state.getState();
    
    // Update library count
    const countBadge = document.getElementById('library-count');
    if (countBadge) {
      countBadge.textContent = this.state.getLibraryCount();
    }

    // Render based on current view
    if (state.currentView === VIEWS.SEARCH) {
      this.renderSearchResults();
    } else if (state.currentView === VIEWS.LIBRARY) {
      this.renderLibrary();
    }
  }

  /**
   * Render search results
   */
  renderSearchResults() {
    const container = getElement('search-results');
    if (!container) return;

    const state = this.state.getState();

    if (state.isLoading) {
      container.innerHTML = `
        <div class="loading">
          <div class="spinner"></div>
        </div>
      `;
      return;
    }

    if (state.searchResults.length === 0) {
      container.innerHTML = `
        <div class="results__message">
          <p>No results yet. Start searching for books!</p>
        </div>
      `;
      return;
    }

    // Create grid
    const grid = document.createElement('div');
    grid.className = 'results-grid';

    state.searchResults.forEach(book => {
      const isInLibrary = this.state.hasBook(book.id);
      const card = createBookCard(book, {
        showAddButton: true,
        showCopyButton: true,
        isInLibrary
      });
      grid.appendChild(card);
    });

    container.innerHTML = '';
    container.appendChild(grid);
  }

  /**
   * Render library view
   */
  renderLibrary() {
    const container = getElement('library-results');
    if (!container) return;

    const state = this.state.getState();

    if (state.library.length === 0) {
      container.innerHTML = `
        <div class="results__message results__message--empty">
          <p>Your library is empty.</p>
          <p>Start searching to add books!</p>
        </div>
      `;
      return;
    }

    // Create grid
    const grid = document.createElement('div');
    grid.className = 'results-grid';

    state.library.forEach(book => {
      const card = createBookCard(book, {
        showAddButton: false,
        showCopyButton: true,
        showEditButton: true,
        showDeleteButton: true,
        showNotesButton: true,
        isInLibrary: true
      });
      grid.appendChild(card);
    });

    container.innerHTML = '';
    container.appendChild(grid);
  }
}

// App instance is set in main.js
