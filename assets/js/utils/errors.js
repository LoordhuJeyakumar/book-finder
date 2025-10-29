/**
 * Custom Error Classes
 * Specific error types for better error handling
 * @module errors
 */

/**
 * Book not found error
 */
export class BookNotFoundError extends Error {
  constructor(bookId) {
    super(`Book with id "${bookId}" not found in library`);
    this.name = 'BookNotFoundError';
    this.bookId = bookId;
  }
}

/**
 * Duplicate book error
 */
export class DuplicateBookError extends Error {
  constructor(book) {
    super(`Book "${book.title}" by ${book.author} already exists in library`);
    this.name = 'DuplicateBookError';
    this.book = book;
  }
}

/**
 * Storage quota exceeded error
 */
export class StorageQuotaError extends Error {
  constructor() {
    super('localStorage is full. Please remove some books to add more.');
    this.name = 'StorageQuotaError';
  }
}

/**
 * Validation error
 */
export class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

/**
 * API error
 */
export class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
  }
}
