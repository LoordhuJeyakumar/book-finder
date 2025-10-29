/**
 * Input Validation Utilities
 * Validates user input using regular expressions
 * @module validation
 */

/**
 * Validation patterns
 */
export const patterns = {
  isbn: /^(?:\d{10}|\d{13})$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  year: /^(19|20)\d{2}$/,
  title: /^.{1,200}$/,
  author: /^.{1,100}$/,
  url: /^https?:\/\/.+/,
  alphanumeric: /^[a-zA-Z0-9\s]+$/
};

/**
 * Validate ISBN
 * @param {string} isbn - ISBN to validate
 * @returns {boolean} True if valid
 */
export function validateISBN(isbn) {
  if (!isbn) return true; // Optional field
  return patterns.isbn.test(isbn);
}

/**
 * Validate email
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export function validateEmail(email) {
  return patterns.email.test(email);
}

/**
 * Validate year
 * @param {number} year - Year to validate
 * @returns {boolean} True if valid
 */
export function validateYear(year) {
  if (!year) return true;
  return patterns.year.test(String(year));
}

/**
 * Validate title
 * @param {string} title - Title to validate
 * @returns {boolean} True if valid
 */
export function validateTitle(title) {
  if (!title || title.trim() === '') return false;
  return patterns.title.test(title.trim());
}

/**
 * Validate author
 * @param {string} author - Author to validate
 * @returns {boolean} True if valid
 */
export function validateAuthor(author) {
  if (!author || author.trim() === '') return false;
  return patterns.author.test(author.trim());
}

/**
 * Sanitize HTML from input
 * @param {string} input - Input to sanitize
 * @returns {string} Sanitized input
 */
export function sanitizeInput(input) {
  if (!input) return '';
  // Remove HTML tags
  return input.replace(/<[^>]*>/g, '').trim();
}

/**
 * Extract year from text
 * @param {string} text - Text to extract year from
 * @returns {number|null} Year if found
 */
export function extractYear(text) {
  const match = text.match(/\b(19|20)\d{2}\b/);
  return match ? parseInt(match[0]) : null;
}

/**
 * Validate book data
 * @param {Object} book - Book object
 * @returns {Object} Validation result
 */
export function validateBook(book) {
  const errors = [];

  if (!validateTitle(book.title)) {
    errors.push('Title is required and must be 1-200 characters');
  }

  if (!validateAuthor(book.author)) {
    errors.push('Author is required and must be 1-100 characters');
  }

  if (!validateISBN(book.isbn)) {
    errors.push('ISBN must be 10 or 13 digits');
  }

  if (book.publishYear && !validateYear(book.publishYear)) {
    errors.push('Year must be between 1900-2099');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}
