/**
 * Helper Utility Functions
 * @module helpers
 */

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Format book data for display
 * @param {Object} book - Book object
 * @returns {string} Formatted book details
 */
export function formatBookDetails(book) {
  const title = book.title || 'Unknown Title';
  const author = book.author || 'Unknown Author';
  const isbn = book.isbn || 'N/A';
  const dateAdded = book.dateAdded ? new Date(book.dateAdded).toLocaleDateString() : 'Unknown';
  
  return `${title} | ${author} | ${isbn} | Added: ${dateAdded}`;
}

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export function generateId() {
  return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Validate book data
 * @param {Object} book - Book object to validate
 * @returns {boolean} True if valid
 */
export function validateBook(book) {
  return book && 
         typeof book.title === 'string' && 
         book.title.trim() !== '' &&
         typeof book.author === 'string' && 
         book.author.trim() !== '';
}

/**
 * Sanitize HTML to prevent XSS
 * @param {string} str - String to sanitize
 * @returns {string} Sanitized string
 */
export function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export function truncateText(text, maxLength = 50) {
  if (!text || text.length <= maxLength) {
    return text;
  }
  return text.substring(0, maxLength) + '...';
}

/**
 * Check if device is mobile
 * @returns {boolean} True if mobile device
 */
export function isMobile() {
  return window.innerWidth < 768;
}

/**
 * Get current timestamp
 * @returns {string} ISO timestamp
 */
export function getCurrentTimestamp() {
  return new Date().toISOString();
}

/**
 * Parse and safely get JSON from localStorage
 * @param {string} key - localStorage key
 * @param {*} defaultValue - Default value if not found
 * @returns {*} Parsed value or default
 */
export function getFromStorage(key, defaultValue = []) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return defaultValue;
  }
}

/**
 * Save to localStorage with error handling
 * @param {string} key - localStorage key
 * @param {*} value - Value to save
 * @returns {boolean} True if successful
 */
export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    if (error.name === 'QuotaExceededError') {
      alert('Storage is full. Please remove some books.');
    }
    return false;
  }
}

/**
 * Delay execution
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise} Promise that resolves after delay
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Format date to readable string
 * @param {string} isoDate - ISO date string
 * @returns {string} Formatted date
 */
export function formatDate(isoDate) {
  if (!isoDate) return 'Unknown';
  const date = new Date(isoDate);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

/**
 * Create AbortController with timeout
 * @param {number} timeout - Timeout in milliseconds
 * @returns {AbortController} Controller with timeout
 */
export function createTimeoutController(timeout) {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), timeout);
  return controller;
}
