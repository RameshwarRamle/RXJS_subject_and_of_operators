import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatButtonModule} from '@angular/material/button';
import{MatIconModule} from '@angular/material/icon';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TemplateDrivenComponent } from './shared/components/template-driven/template-driven.component';
import { StudentCrudComponent } from './shared/components/student-crud/student-crud.component';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';
import { StudentTableComponent } from './shared/components/student-table/student-table.component';
import { FormsModule } from '@angular/forms';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { MovieDashboardComponent } from './shared/components/movie-dashboard/movie-dashboard.component';
import { MovieFormComponent } from './shared/components/movie-form/movie-form.component';
import { MovieCardsComponent } from './shared/components/movie-cards/movie-cards.component';
import { PostDashboardComponent } from './shared/components/post-dashboard/post-dashboard.component';
import { PostFormComponent } from './shared/components/post-form/post-form.component';
import { PostCardsComponent } from './shared/components/post-cards/post-cards.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';
import { MatDialogModule } from '@angular/material/dialog';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HomeComponent } from './shared/components/home/home.component';
import { AboutComponent } from './shared/components/about/about.component';
import { PostComponent } from './shared/components/post/post.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { RouterModule } from '@angular/router';
import { PostRoutingModule } from './post.routing';
import { HttpClientModule } from '@angular/common/http';
import { OneComponent } from './shared/components/one/one.component';
import { TwoComponent } from './shared/components/two/two.component';
import { ThreeComponent } from './shared/components/three/three.component';


@NgModule({
  declarations: [
    AppComponent,
    TemplateDrivenComponent,
    StudentCrudComponent,
    StudentFormComponent,
    StudentTableComponent,
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    MovieDashboardComponent,
    MovieFormComponent,
    MovieCardsComponent,
    PostDashboardComponent,
    PostFormComponent,
    PostCardsComponent,
    GetConfirmComponent,
    ReactiveFormComponent,
    HomeComponent,
    AboutComponent,
    PostComponent,
    NavbarComponent,
    OneComponent,
    TwoComponent,
    ThreeComponent,

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    FormsModule,
    MatSnackBarModule,
    MatDialogModule,
    ReactiveFormsModule,
    RouterModule,
    PostRoutingModule,
    HttpClientModule
    
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
