/**
 * State Manager
 * Handles application state and localStorage persistence
 * @module stateManager
 */

import { getFromStorage, saveToStorage } from '../utils/helpers.js';
import { CONFIG } from '../utils/constants.js';

export class StateManager {
  constructor() {
    this.state = {
      library: this.loadLibrary(),
      currentView: CONFIG.DEFAULT_VIEW,
      searchQuery: '',
      searchResults: [],
      isLoading: false,
      error: null
    };
    
    this.listeners = [];
  }

  /**
   * Get current state
   * @returns {Object} Current state
   */
  getState() {
    return { ...this.state };
  }

  /**
   * Update state and notify listeners
   * @param {Object} newState - New state properties
   */
  setState(newState) {
    this.state = { ...this.state, ...newState };
    this.notifyListeners();
  }

  /**
   * Subscribe to state changes
   * @param {Function} listener - Callback function
   */
  subscribe(listener) {
    this.listeners.push(listener);
    // Call immediately with current state
    listener(this.state);
  }

  /**
   * Notify all listeners of state changes
   */
  notifyListeners() {
    this.listeners.forEach(listener => {
      try {
        listener(this.state);
      } catch (error) {
        console.error('Error in state listener:', error);
      }
    });
  }

  /**
   * Load library from localStorage
   * @returns {Array} Library array
   */
  loadLibrary() {
    return getFromStorage(CONFIG.STORAGE_KEYS.LIBRARY, []);
  }

  /**
   * Save library to localStorage
   */
  saveLibrary() {
    saveToStorage(CONFIG.STORAGE_KEYS.LIBRARY, this.state.library);
  }

  /**
   * Add book to library
   * @param {Object} book - Book object
   */
  addBook(book) {
    // Check for duplicates by ISBN or title+author
    // const isDuplicate = this.state.library.some(b => {
    //   return b.isbn === book.isbn || 
    //          (b.title === book.title && b.author === book.author);
    // });

    // if (isDuplicate) {
    //   return false;
    // }

    const newBook = {
      ...book,
      id: book.id || `book_${Date.now()}`,
      dateAdded: new Date().toISOString(),
      notes: ''
    };

    this.state.library.push(newBook);
    this.saveLibrary();
    this.notifyListeners();
    return true;
  }

  /**
   * Remove book from library
   * @param {string} bookId - Book ID
   */
  removeBook(bookId) {
    this.state.library = this.state.library.filter(book => book.id !== bookId);
    this.saveLibrary();
    this.notifyListeners();
  }

  /**
   * Update book in library
   * @param {string} bookId - Book ID
   * @param {Object} updates - Properties to update
   */
  updateBook(bookId, updates) {
    this.state.library = this.state.library.map(book => 
      book.id === bookId ? { ...book, ...updates } : book
    );
    this.saveLibrary();
    this.notifyListeners();
  }

  /**
   * Get book by ID
   * @param {string} bookId - Book ID
   * @returns {Object|null} Book object or null
   */
  getBook(bookId) {
    return this.state.library.find(book => book.id === bookId) || null;
  }

  /**
   * Check if book is in library
   * @param {string} bookId - Book ID or ISBN
   * @returns {boolean} True if book is in library
   */
  hasBook(bookId) {
    return this.state.library.some(book => book.id === bookId);
  }

  /**
   * Get library count
   * @returns {number} Number of books in library
   */
  getLibraryCount() {
    return this.state.library.length;
  }

  /**
   * Clear search results
   */
  clearSearchResults() {
    this.setState({ searchResults: [] });
  }

  /**
   * Set loading state
   * @param {boolean} isLoading - Loading state
   */
  setLoading(isLoading) {
    this.setState({ isLoading });
  }

  /**
   * Set error
   * @param {string|null} error - Error message
   */
  setError(error) {
    this.setState({ error });
  }

  /**
   * Sort library by criteria
   * @param {string} criteria - Sort criteria (title, author, year, dateAdded)
   */
  sortLibrary(criteria = 'title') {
    this.state.library.sort((a, b) => {
      switch(criteria) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'author':
          return a.author.localeCompare(b.author);
        case 'year':
          return (b.publishYear || 0) - (a.publishYear || 0);
        case 'dateAdded':
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        case 'recent':
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        default:
          return 0;
      }
    });
    this.saveLibrary();
    this.notifyListeners();
  }

  /**
   * Search in library
   * @param {string} query - Search query
   * @returns {Array} Filtered books
   */
  searchInLibrary(query) {
    if (!query || query.trim() === '') {
      return this.state.library;
    }

    const searchLower = query.toLowerCase().trim();
    
    return this.state.library.filter(book => 
      book.title.toLowerCase().includes(searchLower) ||
      book.author.toLowerCase().includes(searchLower) ||
      (book.notes && book.notes.toLowerCase().includes(searchLower)) ||
      (book.isbn && book.isbn.includes(searchLower))
    );
  }

  /**
   * Get library statistics
   * @returns {Object} Statistics object
   */
  getLibraryStats() {
    const library = this.state.library;
    
    return {
      totalBooks: library.length,
      booksWithNotes: library.filter(b => b.notes && b.notes.trim() !== '').length,
      oldestYear: Math.min(...library.map(b => b.publishYear || new Date().getFullYear())),
      newestYear: Math.max(...library.map(b => b.publishYear || new Date().getFullYear())),
      byDecade: library.reduce((acc, book) => {
        const year = book.publishYear || new Date().getFullYear();
        const decade = Math.floor(year / 10) * 10;
        acc[decade] = (acc[decade] || 0) + 1;
        return acc;
      }, {})
    };
  }

  /**
   * Check if book is duplicate
   * Uses Set for efficient checking
   * @param {Object} book - Book to check
   * @returns {boolean} True if duplicate
   */
  isDuplicate(book) {
    const isbns = new Set(this.state.library.map(b => b.isbn).filter(Boolean));
    const titles = new Set(
      this.state.library.map(b => `${b.title}|${b.author}`.toLowerCase())
    );
    
    const bookKey = `${book.title}|${book.author}`.toLowerCase();
    
    return isbns.has(book.isbn) || titles.has(bookKey);
  }

  /**
   * Export library as JSON
   * Uses Object.entries() and JSON.stringify()
   */
  exportLibrary() {
    const exportData = {
      exportDate: new Date().toISOString(),
      version: '1.0',
      totalBooks: this.state.library.length,
      books: this.state.library.map(book => ({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        year: book.publishYear,
        notes: book.notes,
        dateAdded: book.dateAdded
      }))
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], 
      { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `book-library-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
