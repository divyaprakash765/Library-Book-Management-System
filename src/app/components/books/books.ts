import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { BookModel, BookService } from '../../services/book';
import { User } from '../../services/user';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books {

  filteredBooks: BookModel[] = [];

  constructor(public bookService: BookService,public userService : User) {
    this.filteredBooks = this.bookService.getBooks()();
  }
  user:any
  ngOnInit(){
    this.user = JSON.parse(localStorage.getItem('user') || '{}');
  }

  isAddBook = false;
  isEditMode = false;
  editIndex: number | null = null;

  newBook: BookModel = {
    name: '',
    publisher: '',
    publishDate: ''
  };
  searchQuery = '';
  handleSearch() {
    this.filteredBooks = this.bookService.searchBooks(this.searchQuery);
  }

  handleDelete(name: string) {
    this.bookService.deleteBook(name);
    this.filteredBooks = this.bookService.getBooks()();
  }

  openAddModal() {
    this.isAddBook = true;
    this.isEditMode = false;
    this.newBook = { name: '', publisher: '', publishDate: '' };
  }

  openEditModal(book: BookModel, index: number) {
    this.isAddBook = true;
    this.isEditMode = true;
    this.editIndex = index;
    this.newBook = { ...book };
  }

  saveBook() {

    if (!this.newBook.name || !this.newBook.publisher || !this.newBook.publishDate) {
      alert("Fill all fields");
      return;
    }

    if (this.isEditMode && this.editIndex !== null) {
      this.bookService.updateBook(this.editIndex, this.newBook);
    } else {
      this.bookService.addBook(this.newBook);
    }

    this.filteredBooks = this.bookService.getBooks()();

    this.isAddBook = false;
    this.isEditMode = false;
    this.editIndex = null;
  }

  isAdmin(){
    return this.user.role === "Admin";
  }
}