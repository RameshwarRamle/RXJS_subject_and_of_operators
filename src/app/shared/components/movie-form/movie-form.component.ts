import { Component, OnInit, Output, Input, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ViewChild } from '@angular/core';
import { Imovie } from '../../const/interface';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss'],
})
export class MovieFormComponent implements OnInit {
  @ViewChild('movieform') movieform!: NgForm;

  @Input() oneditmovie!: Imovie;

  @Output() addmovie = new EventEmitter<Imovie>();

  @Output() updatemovie = new EventEmitter<Imovie>();

  isineditmode: boolean = false;
  constructor() {}

  ngOnInit(): void {}

  onSubmit() {
    let new_movie = { ...this.movieform.value, id: Date.now().toString() };
    this.addmovie.emit(new_movie);
    this.movieform.reset()
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['oneditmovie'] && this.oneditmovie) {
      this.isineditmode = true;

      setTimeout(() => {
        this.movieform.form.patchValue({
          backdrop_path: this.oneditmovie.backdrop_path,
          original_title: this.oneditmovie.original_title,
          overview:this.oneditmovie.overview,
          poster_path: this.oneditmovie.poster_path,
          title: this.oneditmovie.title,
          vote_average: this.oneditmovie.vote_average,
        });
      });
    }
  }


  onUpdate(){
    let updated_movie = {...this.movieform.value, id:this.oneditmovie.id}

    this.updatemovie.emit(updated_movie)

    this.movieform.reset()
  }
}
