import { Component } from '@angular/core';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { OpenLibraryService } from '../../services/open-library';

@Component({
  selector: 'app-book-list',
  standalone: false,
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookListComponent {
    books: Book[] = [];
    query: string = '';

    constructor(
        private openLibraryService: OpenLibraryService,
        private bookService: BookService
    ) {}

    search(): void {
        if (!this.query.trim()) {
        return;
        }
  
        this.openLibraryService.searchBooks(this.query).subscribe({
        next: (data) => this.books = data,
        error: (err) => console.error(err)
        });
    }

    addToMyLibrary(book: Book) {
  console.log('🟢 Click en añadir:', book);

  if (!book.openLibraryId) {
    console.error('❌ NO hay openLibraryId', book);
    return;
  }

  this.openLibraryService.getBookById(book.openLibraryId).subscribe({
    next: (details) => {
      console.log('🔵 Detalles OpenLibrary:', details);

      const bookToSave: Book = {
        title: book.title,
        author: book.author,
        year: book.year,
        openLibraryId: book.openLibraryId,
        synopsis: details.synopsis,
        pages: details.pages,
        coverUrl: details.coverUrl ?? 'img/default-cover.jpg',
        comment: '',
        rating: 0
      };

      console.log('🟣 Libro a guardar en MockAPI:', bookToSave);

      this.bookService.createBook(bookToSave).subscribe({
        next: () => {
          console.log('✅ Libro guardado en MockAPI');
          alert('Libro añadido');
        },
        error: (err) => {
          console.error('❌ Error al guardar en MockAPI', err);
        }
      });
    },
    error: (err) => {
      console.error('❌ Error Open Library', err);
    }
  });
}
}
