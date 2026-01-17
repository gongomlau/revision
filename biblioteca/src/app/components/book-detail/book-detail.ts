import { Component, OnInit,OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MyBookService } from '../../services/my-book';
import { Book } from '../../models/book';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-book-detail',
  standalone: false,
  templateUrl: './book-detail.html',
  styleUrls: ['./book-detail.css']
})
export class BookDetailComponent implements OnInit {
    
    book: Book | null = null;
    loading = true;

  constructor(
    private route: ActivatedRoute,
    private myBookService: MyBookService
  ) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        switchMap(params => {
          const id = params.get('id');
          if (!id) {
            throw new Error('ID no válido');
          }

          this.loading = true;
          return this.myBookService.getFullBook(id);
        })
      )
      .subscribe({
        next: (book) => {
          console.log('📘 Book recibido:', book);
          this.book = book;
          this.loading = false;
        },
        error: (err) => {
          console.error(err);
          this.loading = false;          
        }
      });
  }
}