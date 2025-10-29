/**
 * Application Constants and Configuration
 * @module constants
 */

export const CONFIG = {
  // API Configuration
  API_BASE_URL: 'https://openlibrary.org',
  API_TIMEOUT: 5000, // 5 seconds
  API_DEBOUNCE_DELAY: 300, // 300ms
  
  // localStorage Keys
  STORAGE_KEYS: {
    LIBRARY: 'bookFinder_library'
  },
  
  // Default Values
  DEFAULT_LIMIT: 20,
  DEFAULT_VIEW: 'search',
  
  // Toast Configuration
  TOAST_DURATION: 3000, // 3 seconds
  
  // Image Placeholder
  NO_COVER_IMAGE: '/assets/images/no-cover.png'
};

export const VIEWS = {
  SEARCH: 'search',
  LIBRARY: 'library'
};

export const BOOK_CARD_ACTIONS = {
  ADD: 'add',
  COPY: 'copy',
  EDIT: 'edit',
  DELETE: 'delete',
  NOTES: 'notes'
};

export const TOAST_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning'
};

export const MODAL_TYPES = {
  EDIT: 'edit',
  NOTES: 'notes',
  CONFIRM: 'confirm'
};

// Error Messages
export const ERROR_MESSAGES = {
  SEARCH_FAILED: 'Failed to search books. Please try again.',
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  INVALID_INPUT: 'Please enter a search query.',
  STORAGE_FULL: 'Storage is full. Please remove some books.',
  CLIPBOARD_FAILED: 'Failed to copy. Please try again.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  BOOK_ADDED: 'Book added to library',
  BOOK_DELETED: 'Book removed from library',
  BOOK_UPDATED: 'Book updated successfully',
  NOTES_SAVED: 'Notes saved',
  COPIED_TO_CLIPBOARD: 'Copied to clipboard!'
};
