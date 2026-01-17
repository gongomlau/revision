import { Component } from '@angular/core';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { Router } from '@angular/router';

@Component({
  selector: 'app-book-create',
  standalone: false,
  templateUrl: './book-create.html',
  styleUrls: ['./book-create.css'],
})
export class BookCreateComponent {
    book: Book = {
    title: '',
    author: '',
    year: 0,
    pages: 0,
    synopsis: '',
    rating: 0,
    comment: '',
    coverUrl: 'img/default-cover.jpg'
    }
    constructor(
        private bookService: BookService, 
        private router: Router
    ) {}

    createBook() {
        this.bookService.createBook(this.book).subscribe( {
            next: () => {
                alert('Libro creado correctamente');
                this.router.navigate(['/books']);
            },
            error: () => {
                alert('Error al crear el libro');
            }
    });
  }
}
