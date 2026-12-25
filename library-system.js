class Book {
  constructor(title, author, isbn, price) {
    this.title = title;
    this.author = author;
    this.price = price;
    this._rating = 0; // Internal property for rating
    this.isbn = isbn;
    Object.defineProperty(this, "isbn", {
      writable: false,
      configurable: false,
    });
  }

  get rating() {
    return this._rating;
  }

  set rating(value) {
    if (value >= 1 && value <= 5) {
      this._rating = value;
    } else {
      console.log("Invalid rating! Must be between 1 and 5.");
    }
  }

  getSummary() {
    return `${this.title} by ${this.author} (ISBN: ${this.isbn}) - Rs. ${this.price}`;
  }
}

class EBook extends Book {
  constructor(title, author, isbn, price, fileSizeMB) {
    super(title, author, isbn, price);
    this.fileSizeMB = fileSizeMB;
  }

  getSummary() {
    return `${super.getSummary()} | Format: E-Book (${this.fileSizeMB} MB)`;
  }
}

class Library {
  static totalBooksTracked = 0;

  constructor(libraryName) {
    this.libraryName = libraryName;
    this.books = [];
  }

  addBook(book) {
    this.books.push(book);
    Library.totalBooksTracked++;
    console.log(`Added '${book.title}' to ${this.libraryName}.`);
  }

  findByAuthor(authorName) {
    return this.books.filter(
      (book) => book.author?.toLowerCase() === authorName?.toLowerCase()
    );
  }

  getTotalValue() {
    return this.books.reduce((total, book) => total + book.price, 0);
  }

  static comparePrice(book1, book2) {
    if (book1.price < book2.price) {
      return `${book1.title} is cheaper than ${book2.title}.`;
    } else if (book2.price < book1.price) {
      return `${book2.title} is cheaper than ${book1.title}.`;
    } else {
      return "Both books have the same price.";
    }
  }
}

const book1 = new Book("Clean Code", "Robert C. Martin", "978-0132350884", 2500);
const book2 = new Book("The Pragmatic Programmer", "Andrew Hunt", "978-0135957059", 3000);
const ebook1 = new EBook("You Don't Know JS", "Kyle Simpson", "978-1491904244", 1200, 15);
const ebook2 = new EBook("Eloquent JavaScript", "Marijn Haverbeke", "978-1593279509", 1500, 22);

console.log("\n--- 1. Test Read-Only ISBN ---");
book1.isbn = "00000"; // Ignored because writable: false
console.log("Book 1 ISBN:", book1.isbn); // Still 978-0132350884

console.log("\n--- 2. Test Getter & Setter ---");
book1.rating = 4.5; // Valid
console.log("Valid Rating:", book1.rating); // 4.5
book1.rating = 10; // Triggers error message
console.log("Rating after invalid attempt:", book1.rating); // Still 4.5

console.log("\n--- 3. Test Method Overriding ---");
console.log(book1.getSummary());
console.log(ebook1.getSummary());

console.log("\n--- 4. Test Library Instance & Static Features ---");
const myLibrary = new Library("Lahore Tech Library");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(ebook1);
myLibrary.addBook(ebook2);

console.log("Total Books Tracked (Static):", Library.totalBooksTracked); // 4
console.log("Books by Kyle Simpson:", myLibrary.findByAuthor("Kyle Simpson"));
console.log("Total Inventory Value: Rs.", myLibrary.getTotalValue()); // 8200
console.log("Price Comparison:", Library.comparePrice(book1, ebook1));
