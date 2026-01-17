import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { map, Observable, catchError,switchMap } from 'rxjs';

import { Book } from '../models/book';
import { BookService } from '../services/book';
import { OpenLibraryService } from '../services/open-library';

@Injectable({
  providedIn: 'root',
})
export class MyBookService {
    constructor(
    private bookService: BookService,
    private openLibrary: OpenLibraryService
  ) {}

    getFullBook(id: string): Observable<Book> {
        return this.bookService.getBookById(id).pipe(
            switchMap(book => {
            if (!book.openLibraryId) {
                return of(book);
            }

            return this.openLibrary.getBookById(book.openLibraryId).pipe(
                map(ol => ({
                ...book,
                pages: book.pages || 0,
                synopsis: book.synopsis || ol.synopsis || '',
                })),
                catchError(() => of(book))
            );
            })
        );
    }
}
