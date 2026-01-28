import { Component, Input, OnInit } from '@angular/core';
import { Imovie } from '../../const/interface';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-movie-cards',
  templateUrl: './movie-cards.component.html',
  styleUrls: ['./movie-cards.component.scss']
})
export class MovieCardsComponent implements OnInit {

  @Input() movie!:Imovie

  @Output() removemovie = new EventEmitter<number>();

  @Output() editmovie = new EventEmitter<Imovie>();

  constructor() { }

  ngOnInit(): void {
  }

  onRemove(id:number){
    this.removemovie.emit(id)
  }

  onEdit(movie:Imovie){
    this.editmovie.emit(movie)
  }
}
