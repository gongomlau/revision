import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { BookService } from '../../services/book';
import { Book } from '../../models/book';

@Component({
  selector: 'app-my-book-list',
  standalone: false,
  templateUrl: './my-book-list.html',
  styleUrls: ['./my-book-list.css']
})
export class MyBookListComponent implements OnInit {

    myBooks: Book[] = [];
    loading: boolean = true;

    constructor(
        private bookService: BookService,
        private router: Router
    ) { }

    ngOnInit(): void {
        this.loadMyBooks();
        
        this.router.events
            .pipe(filter(event => event instanceof NavigationEnd))
            .subscribe(() => {
                this.loadMyBooks();
            });
    }   
    loadMyBooks() {
        this.bookService.getBooks().subscribe(data => {
        this.myBooks = data;
        this.loading = false;
        });
    }

    deleteBook(id: string) {
        if (!confirm('¿Seguro que quieres eliminar este libro?')) return;

        this.bookService.deleteBook(id).subscribe({
            next: () => {
                this.myBooks = this.myBooks.filter(book => book.id !== id);
            },
            error: () => alert('Error al eliminar')
        });
    }
  
}