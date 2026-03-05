import { Injectable, signal } from '@angular/core';

export interface BookModel {
  name: string;
  publisher: string;
  publishDate: string;
}

@Injectable({
  providedIn: 'root',
})
export class BookService {

  private books = signal<BookModel[]>([
    { name: "The 48 Laws of Power", publisher: "Penguin Books", publishDate: "1998-09-01" },
    { name: "Atomic Habits", publisher: "Avery", publishDate: "2018-10-16" },
    { name: "Rich Dad Poor Dad", publisher: "Warner Books", publishDate: "1997-04-01" },
    { name: "The Alchemist", publisher: "HarperOne", publishDate: "1988-05-01" },
    { name: "Think and Grow Rich", publisher: "The Ralston Society", publishDate: "1937-01-01" },
    { name: "Deep Work", publisher: "Grand Central Publishing", publishDate: "2016-01-05" },
    { name: "Sapiens", publisher: "Harvill Secker", publishDate: "2011-01-01" },
    { name: "The Psychology of Money", publisher: "Harriman House", publishDate: "2020-09-08" }
  ]);

  noOfBooks = signal(this.books().length);

  getBooks() {
    return this.books;
  }

  addBook(book: BookModel) {
    this.books.update(current => [...current, book]);
    this.noOfBooks.set(this.books().length);
  }

  updateBook(index: number, updatedBook: BookModel) {
    this.books.update(current => {
      const updated = [...current];
      updated[index] = updatedBook;
      return updated;
    });
  }

  deleteBook(name: string) {
    this.books.update(current =>
      current.filter(book => book.name !== name)
    );
    this.noOfBooks.set(this.books().length);
  }

  searchBooks(query: string) {
    if (!query.trim()) return this.books();

    return this.books().filter(book =>
      book.name.toLowerCase().includes(query.toLowerCase())
    );
  }
}
