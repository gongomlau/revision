import { Component, OnInit } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';


@Component({
  selector: 'app-book-edit',
  standalone: false,
  templateUrl: './book-edit.html',
  styleUrls: ['./book-edit.css'],
})
export class BookEditComponent implements OnInit {
  book: Book | null = null;
  id!: string;
  loading = true;
  
  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private router: Router
  ) {}

  ngOnInit(): void {
    console.log('🔥 BOOK EDIT COMPONENT CARGADO');

    this.route.paramMap.subscribe(params => {
      this.id = params.get('id') || '';
      console.log('🟡 ID recibido:', this.id);
      this.loadBook();
    });
  }

  loadBook(): void {
    this.loading = true;
    this.bookService.getBookById(this.id).subscribe({
      next: (data) => {
        console.log('🔵 Libro recibido desde MockAPI:', data);
        this.book = data;
        this.loading = false;
      },
      error: () => {
        alert('Error al cargar el libro');
        this.loading = false;
      }
    });
  }

  updateBook(): void {
    if (!this.book) return; // 🔑 protección clave

    this.bookService.updateBook(this.id, this.book).subscribe({
      next: () => {
        alert('Libro actualizado correctamente');
        this.router.navigate(['/my-books']);
      },
      error: () => {
        alert('Error al actualizar el libro');
      }
    });
  }
}