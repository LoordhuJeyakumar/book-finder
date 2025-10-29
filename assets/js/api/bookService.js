/**
 * Book Service
 * Handles Open Library API integration
 * @module bookService
 */

import { CONFIG } from '../utils/constants.js';
import { createTimeoutController } from '../utils/helpers.js';

export class BookService {
  constructor() {
    this.baseUrl = CONFIG.API_BASE_URL;
    this.cache = new Map();
    this.timeout = CONFIG.API_TIMEOUT;
  }

  /**
   * Search for books
   * @param {string} query - Search query
   * @param {number} limit - Number of results
   * @returns {Promise<Array>} Array of book objects
   */
  async search(query, limit = CONFIG.DEFAULT_LIMIT) {
    if (!query || query.trim() === '') {
      throw new Error('Search query cannot be empty');
    }

    const cacheKey = `search_${query}_${limit}`;
    
    // Check cache
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const controller = createTimeoutController(this.timeout);
      const url = `${this.baseUrl}/search.json?q=${encodeURIComponent(query)}&limit=${limit}`;
      
      const response = await fetch(url, {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const books = this.formatBooks(data.docs || []);
      
      // Cache results
      this.cache.set(cacheKey, books);
      return books;
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request timeout - please try again');
      }
      throw error;
    }
  }

  /**
   * Format API data to internal book format
   * @param {Array} apiBooks - Raw API books
   * @returns {Array} Formatted books
   */
  formatBooks(apiBooks) {
    return apiBooks.map(book => this.formatBook(book));
  }

  /**
   * Format single book
   * @param {Object} bookData - Raw API book data
   * @returns {Object} Formatted book object
   */
  formatBook(bookData) {
    return {
      id: bookData.key?.replace('/works/', '') || `book_${Date.now()}`,
      title: bookData.title || 'Unknown Title',
      author: bookData.author_name?.[0] || 'Unknown Author',
      allAuthors: bookData.author_name || [],
      isbn: bookData.isbn?.[0] || '',
      isbns: bookData.isbn || [],
      coverUrl: this.getCoverUrl(bookData.cover_i),
      publishYear: bookData.first_publish_year || null,
      publisher: bookData.publisher?.[0] || 'Unknown',
      language: bookData.language?.[0] || 'Unknown',
      key: bookData.key,
      notes: '',
      dateAdded: new Date().toISOString()
    };
  }

  /**
   * Get cover image URL
   * @param {number} coverId - Cover ID
   * @param {string} size - Image size (S, M, L)
   * @returns {string} Cover URL
   */
  getCoverUrl(coverId, size = 'M') {
    if (!coverId) {
      return CONFIG.NO_COVER_IMAGE;
    }
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  }

  /**
   * Clear API cache
   */
  clearCache() {
    this.cache.clear();
  }

  /**
   * Get cache size
   * @returns {number} Cache size
   */
  getCacheSize() {
    return this.cache.size;
  }
}
