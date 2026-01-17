import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, forkJoin,switchMap } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class OpenLibraryService {
 
    private baseUrl = 'https://openlibrary.org';

    constructor(private http: HttpClient) { }

    searchBooks(query: string): Observable<Book[]> {
        const url = `${this.baseUrl}/search.json?q=${encodeURIComponent(query)}`;
        console.log('URL:', url);

        return this.http.get<any>(url).pipe(
            map(response =>
            response.docs.map((item: any) => ({
                openLibraryId: item.key.replace('/works/', ''),
                title: item.title,
                author: item.author_name ? item.author_name[0] : 'Desconocido',
                year: item.first_publish_year,
                coverUrl: item.cover_i
                    ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`
                    : 'img/default-cover.jpg'
            }))
            )
        );
    }

    getBookById(id: string): Observable<Partial<Book>> {
        const workUrl = `${this.baseUrl}/works/${id}.json`;
        const editionsUrl = `${this.baseUrl}/works/${id}/editions.json?limit=5`;

        return forkJoin({
            work: this.http.get<any>(workUrl),
            editions: this.http.get<any>(editionsUrl)
        }).pipe(
            map(({ work, editions }) => {
            const editionWithPages = editions.entries?.find(
                (e: any) => e.number_of_pages
            );

            return {
                synopsis:
                typeof work.description === 'string'
                    ? work.description
                    : work.description?.value,

                pages: editionWithPages?.number_of_pages,

                coverUrl: work.covers?.[0]
                ? `https://covers.openlibrary.org/b/id/${work.covers[0]}-L.jpg`
                : 'img/default-cover.jpg'
            };
            })
        );
        }
}