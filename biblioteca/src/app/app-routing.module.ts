import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { BookListComponent } from './components/book-list/book-list';
import { MyBookListComponent } from './components/my-book-list/my-book-list';
import { BookDetailComponent } from './components/book-detail/book-detail';
import { BookCreateComponent } from './components/book-create/book-create';
import { BookEditComponent } from './components/book-edit/book-edit';

const routes: Routes = [
    { path: '', component: HomeComponent },

    // Open Library routes
    { path: 'books', component: BookListComponent },
    

    // My Library routes
    { path: 'my-books', component: MyBookListComponent },
    { path: 'my-books/create', component: BookCreateComponent },
    { path: 'my-books/:id', component: BookDetailComponent },
    { path: 'my-books/edit/:id', component: BookEditComponent }
    
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
