import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
    private baseUrl = 'https://695a04cf950475ada46598af.mockapi.io/api/v1/books'; 

    constructor(private http: HttpClient) { }

    getBooks(): Observable<Book[]> {
        return this.http.get<Book[]>(this.baseUrl);
    }

    getBookById(id: string): Observable<Book> {
        return this.http.get<Book>(`${this.baseUrl}/${id}`);
    }

    createBook(book: Book): Observable<Book> {
        return this.http.post<Book>(this.baseUrl, book);
    }

    updateBook(id: string, book: Book): Observable<Book> {
        return this.http.put<Book>(`${this.baseUrl}/${id}`, book);
    }

    deleteBook(id: string): Observable<void> {
        const url = `${this.baseUrl}/${id}`;
        return this.http.delete<void>(url);
    }
}
