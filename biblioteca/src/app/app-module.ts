import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app';

import { HomeComponent } from './components/home/home';
import { BookListComponent } from './components/book-list/book-list';
import { MyBookListComponent } from './components/my-book-list/my-book-list';
import { BookDetailComponent } from './components/book-detail/book-detail';
import { BookCreateComponent } from './components/book-create/book-create';
import { BookEditComponent } from './components/book-edit/book-edit';


@NgModule({
  declarations: [
    AppComponent,
    BookListComponent,
    HomeComponent,
    BookDetailComponent,
    BookCreateComponent,
    BookEditComponent,
    MyBookListComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    CommonModule,
    FormsModule,
    
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
