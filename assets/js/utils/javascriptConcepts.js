/**
 * JavaScript Concepts Demo
 * Demonstrates core JavaScript concepts not yet in the main app
 * @module javascriptConcepts
 */

// ========================================
// 1. ARRAY METHODS (Missing)
// ========================================

/**
 * Reduce - Accumulate values into single result
 */
export function demonstrateReduce() {
  const numbers = [1, 2, 3, 4, 5];
  
  // Sum all numbers
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  console.log('Sum:', sum); // 15
  
  // Find max
  const max = numbers.reduce((acc, num) => acc > num ? acc : num);
  console.log('Max:', max); // 5
  
  // Group by property
  const books = [
    { genre: 'fiction', title: 'Book A' },
    { genre: 'non-fiction', title: 'Book B' },
    { genre: 'fiction', title: 'Book C' }
  ];
  
  const grouped = books.reduce((acc, book) => {
    if (!acc[book.genre]) acc[book.genre] = [];
    acc[book.genre].push(book);
    return acc;
  }, {});
  
  console.log('Grouped books:', grouped);
}

/**
 * Sort - Sort arrays
 */
export function demonstrateSort() {
  const books = [
    { title: 'Z Book', year: 2020 },
    { title: 'A Book', year: 2018 },
    { title: 'M Book', year: 2019 }
  ];
  
  // Sort by title
  const byTitle = [...books].sort((a, b) => 
    a.title.localeCompare(b.title)
  );
  
  // Sort by year
  const byYear = [...books].sort((a, b) => b.year - a.year);
  
  console.log('Sorted by title:', byTitle);
  console.log('Sorted by year:', byYear);
}

/**
 * Includes - Check if array contains value
 */
export function demonstrateIncludes() {
  const genres = ['fiction', 'non-fiction', 'mystery'];
  
  if (genres.includes('fiction')) {
    console.log('Found fiction genre');
  }
  
  // With objects
  const books = [{ id: 1, title: 'A' }, { id: 2, title: 'B' }];
  const ids = books.map(b => b.id);
  
  if (ids.includes(1)) {
    console.log('Book with id 1 exists');
  }
}

// ========================================
// 2. PROMISES - Advanced
// ========================================

/**
 * Promise.all - Wait for all promises
 */
export async function demonstratePromiseAll() {
  const fetchBook = (id) => fetch(`url/book/${id}`).then(r => r.json());
  
  const bookIds = [1, 2, 3];
  
  // Fetch all books in parallel
  const books = await Promise.all(bookIds.map(fetchBook));
  console.log('All books:', books);
}

/**
 * Promise.race - First to resolve
 */
export async function demonstratePromiseRace() {
  const fastApi = fetch('url1').then(r => r.json());
  const slowApi = fetch('url2').then(r => r.json());
  
  // Get whichever responds first
  const result = await Promise.race([fastApi, slowApi]);
  console.log('First result:', result);
}

/**
 * Promise.allSettled - All results with status
 */
export async function demonstratePromiseAllSettled() {
  const promises = [
    Promise.resolve('Success'),
    Promise.reject('Error'),
    Promise.resolve('Success 2')
  ];
  
  const results = await Promise.allSettled(promises);
  console.log('All settled:', results);
}

/**
 * Promise Chaining
 */
export function demonstratePromiseChaining() {
  fetch('api/books')
    .then(response => {
      if (!response.ok) throw new Error('Failed');
      return response.json();
    })
    .then(data => data.books)
    .then(books => books.filter(b => b.available))
    .then(availableBooks => console.log('Available:', availableBooks))
    .catch(error => console.error('Error:', error))
    .finally(() => console.log('Request complete'));
}

// ========================================
// 3. CALLBACKS & HIGHER-ORDER FUNCTIONS
// ========================================

/**
 * Higher-order function
 */
export function demonstrateHigherOrderFunctions() {
  // Function that returns a function
  function createMultiplier(multiplier) {
    return function(number) {
      return number * multiplier;
    };
  }
  
  const double = createMultiplier(2);
  const triple = createMultiplier(3);
  
  console.log('Double 5:', double(5)); // 10
  console.log('Triple 5:', triple(5)); // 15
}

/**
 * Callback with error handling
 */
export function demonstrateCallbacks() {
  function fetchData(url, callback) {
    fetch(url)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error, null));
  }
  
  fetchData('api/books', (error, data) => {
    if (error) {
      console.error('Error:', error);
    } else {
      console.log('Data:', data);
    }
  });
}

// ========================================
// 4. CLOSURES
// ========================================

/**
 * Closure - Inner function has access to outer scope
 */
export function demonstrateClosures() {
  function createCounter() {
    let count = 0;
    
    return {
      increment: () => ++count,
      decrement: () => --count,
      getCount: () => count
    };
  }
  
  const counter = createCounter();
  console.log('Count:', counter.getCount()); // 0
  counter.increment();
  console.log('Count:', counter.getCount()); // 1
}

/**
 * Private variables with closure
 */
export function demonstratePrivateVariables() {
  class User {
    constructor(name) {
      let _name = name; // private
      
      this.getName = () => _name;
      this.setName = (newName) => { _name = newName; };
    }
  }
  
  const user = new User('John');
  console.log(user.getName()); // John
  // user._name is not accessible
}

// ========================================
// 5. FUNCTION COMPOSITION
// ========================================

/**
 * Compose multiple functions
 */
export function demonstrateFunctionComposition() {
  const add = (a, b) => a + b;
  const multiply = (a, b) => a * b;
  const subtract = (a, b) => a - b;
  
  // Compose functions (right to left)
  const compose = (...fns) => (value) => 
    fns.reduceRight((acc, fn) => fn(acc), value);
  
  // Pipe functions (left to right)
  const pipe = (...fns) => (value) =>
    fns.reduce((acc, fn) => fn(acc), value);
  
  // Example: Add 10, multiply by 2, subtract 5
  const result = pipe(
    x => add(x, 10),
    x => multiply(x, 2),
    x => subtract(x, 5)
  )(5);
  
  console.log('Composed result:', result); // 25
}

// ========================================
// 6. REGULAR EXPRESSIONS
// ========================================

/**
 * Pattern matching with RegEx
 */
export function demonstrateRegex() {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isbnPattern = /^\d{10}$|^\d{13}$/;
  const phonePattern = /^\+?[\d\s-()]+$/;
  
  function validateEmail(email) {
    return emailPattern.test(email);
  }
  
  function validateISBN(isbn) {
    return isbnPattern.test(isbn);
  }
  
  function extractNumbers(str) {
    return str.match(/\d+/g);
  }
  
  function sanitizeInput(input) {
    return input.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
  }
  
  console.log('Email valid:', validateEmail('test@example.com'));
  console.log('ISBN valid:', validateISBN('1234567890'));
  console.log('Numbers:', extractNumbers('Hello 123 World 456'));
  console.log('Sanitized:', sanitizeInput('Hello <script>alert(1)</script>'));
}

// ========================================
// 7. SET & MAP
// ========================================

/**
 * Set - Unique values
 */
export function demonstrateSet() {
  // Remove duplicates
  const numbers = [1, 2, 2, 3, 3, 3, 4];
  const unique = [...new Set(numbers)];
  console.log('Unique:', unique); // [1, 2, 3, 4]
  
  // Check existence
  const bookIds = new Set([1, 2, 3, 4, 5]);
  if (bookIds.has(3)) {
    console.log('Book 3 exists');
  }
  
  // Set operations
  const set1 = new Set([1, 2, 3]);
  const set2 = new Set([3, 4, 5]);
  
  // Union
  const union = new Set([...set1, ...set2]);
  console.log('Union:', union); // [1, 2, 3, 4, 5]
  
  // Intersection
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  console.log('Intersection:', intersection); // [3]
  
  // Difference
  const difference = new Set([...set1].filter(x => !set2.has(x)));
  console.log('Difference:', difference); // [1, 2]
}

/**
 * Map - Key-value pairs
 */
export function demonstrateMap() {
  const bookCounts = new Map();
  
  bookCounts.set('fiction', 10);
  bookCounts.set('non-fiction', 5);
  bookCounts.set('mystery', 8);
  
  console.log('Fiction books:', bookCounts.get('fiction'));
  console.log('Has mystery:', bookCounts.has('mystery'));
  console.log('Total:', bookCounts.size);
  
  // Iterate
  bookCounts.forEach((count, genre) => {
    console.log(`${genre}: ${count}`);
  });
  
  // Convert to array
  const entries = [...bookCounts];
  console.log('Entries:', entries);
}

// ========================================
// 8. OBJECT METHODS
// ========================================

/**
 * Object manipulation methods
 */
export function demonstrateObjectMethods() {
  const book = { title: 'JavaScript', author: 'John', year: 2020 };
  
  // Keys
  const keys = Object.keys(book);
  console.log('Keys:', keys); // ['title', 'author', 'year']
  
  // Values
  const values = Object.values(book);
  console.log('Values:', values);
  
  // Entries
  const entries = Object.entries(book);
  console.log('Entries:', entries);
  
  // Assign
  const updated = Object.assign({}, book, { edition: '2nd' });
  console.log('Updated:', updated);
  
  // Freeze
  const frozen = Object.freeze({ data: 'immutable' });
  // frozen.data = 'changed'; // Error in strict mode
  
  // Seal
  const sealed = Object.seal({ data: 'cannot add' });
  sealed.data = 'can modify';
  // sealed.newProp = 'cannot add'; // Error
}

// ========================================
// 9. ERROR HANDLING - ADVANCED
// ========================================

/**
 * Custom Error classes
 */
export class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

export class APIError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = 'APIError';
    this.statusCode = statusCode;
  }
}

/**
 * Error handling with custom errors
 */
export function demonstrateCustomErrors() {
  try {
    const age = -5;
    if (age < 0) {
      throw new ValidationError('Age cannot be negative', 'age');
    }
  } catch (error) {
    if (error instanceof ValidationError) {
      console.error(`Validation error in ${error.field}: ${error.message}`);
    }
  }
}

/**
 * Global error handler
 */
export function setupGlobalErrorHandler() {
  window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Log to error tracking service
  });
  
  window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
    // Log to error tracking service
  });
}

// ========================================
// 10. TIMING FUNCTIONS
// ========================================

/**
 * setInterval example
 */
export function demonstrateSetInterval() {
  let count = 0;
  
  const intervalId = setInterval(() => {
    count++;
    console.log(`Count: ${count}`);
    
    if (count >= 5) {
      clearInterval(intervalId);
      console.log('Interval cleared');
    }
  }, 1000);
}

/**
 * requestAnimationFrame for animations
 */
export function demonstrateRequestAnimationFrame() {
  let start = null;
  
  function animate(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    
    // Update animation
    console.log('Animating...');
    
    if (progress < 1000) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}

// ========================================
// 11. JSON METHODS - ADVANCED
// ========================================

/**
 * Deep cloning with JSON
 */
export function demonstrateJSONClone() {
  const book = {
    title: 'JavaScript',
    author: { name: 'John', age: 30 },
    tags: ['web', 'programming']
  };
  
  // Deep clone
  const clone = JSON.parse(JSON.stringify(book));
  clone.author.name = 'Jane';
  
  console.log('Original:', book.author.name); // John
  console.log('Clone:', clone.author.name); // Jane
}

/**
 * Custom JSON.stringify
 */
export function demonstrateCustomStringify() {
  const book = { title: 'JS', year: 2020, secret: 'hidden' };
  
  const json = JSON.stringify(book, (key, value) => {
    // Exclude secret fields
    if (key === 'secret') return undefined;
    return value;
  });
  
  console.log('Safe JSON:', json);
}

// ========================================
// 12. STRING METHODS - ADVANCED
// ========================================

/**
 * Advanced string manipulation
 */
export function demonstrateStringMethods() {
  const text = '  Hello World  ';
  
  // Trim
  console.log('Trimmed:', text.trim());
  
  // Padding
  console.log('Padded:', '5'.padStart(4, '0')); // 0005
  
  // Template function
  const template = (strings, ...values) => {
    return strings.reduce((acc, str, i) => {
      return acc + str + (values[i] || '');
    }, '');
  };
  
  const name = 'John';
  const age = 30;
  const result = template`Hello, I'm ${name}, ${age} years old`;
  console.log(result);
}

// ========================================
// 13. SYMBOL
// ========================================

/**
 * Symbol for unique identifiers
 */
export function demonstrateSymbol() {
  const id1 = Symbol('id');
  const id2 = Symbol('id');
  
  console.log(id1 === id2); // false (unique)
  
  // Private properties
  const PRIVATE_DATA = Symbol('private');
  
  class User {
    constructor(name) {
      this.name = name;
      this[PRIVATE_DATA] = { secret: 'hidden' };
    }
    
    getPrivate() {
      return this[PRIVATE_DATA];
    }
  }
  
  const user = new User('John');
  console.log(user.getPrivate()); // { secret: 'hidden' }
  // user[PRIVATE_DATA] is not easily accessible
}

// ========================================
// EXPORT ALL DEMONSTRATIONS
// ========================================

export const javascriptConcepts = {
  arrayMethods: {
    reduce: demonstrateReduce,
    sort: demonstrateSort,
    includes: demonstrateIncludes
  },
  promises: {
    all: demonstratePromiseAll,
    race: demonstratePromiseRace,
    allSettled: demonstratePromiseAllSettled,
    chaining: demonstratePromiseChaining
  },
  functions: {
    higherOrder: demonstrateHigherOrderFunctions,
    callbacks: demonstrateCallbacks,
    composition: demonstrateFunctionComposition
  },
  closures: {
    basic: demonstrateClosures,
    private: demonstratePrivateVariables
  },
  regex: demonstrateRegex,
  collections: {
    set: demonstrateSet,
    map: demonstrateMap
  },
  objects: demonstrateObjectMethods,
  errors: {
    custom: demonstrateCustomErrors,
    global: setupGlobalErrorHandler
  },
  timing: {
    interval: demonstrateSetInterval,
    animation: demonstrateRequestAnimationFrame
  },
  json: {
    clone: demonstrateJSONClone,
    custom: demonstrateCustomStringify
  },
  strings: demonstrateStringMethods,
  symbols: demonstrateSymbol
};

console.log('JavaScript Concepts module loaded. Call functions to see demonstrations.');
