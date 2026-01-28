import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../const/interface';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-post-cards',
  templateUrl: './post-cards.component.html',
  styleUrls: ['./post-cards.component.scss']
})
export class PostCardsComponent implements OnInit {

  @Input() post!:Ipost

  @Output() removepost = new EventEmitter<number>()

  @Output() editpost = new EventEmitter<Ipost>()

  constructor() { }

  ngOnInit(): void {
  }

  onRemove(id:number){
    this.removepost.emit(id)
  }

  onEdit(post:Ipost){
    this.editpost.emit(post)
  }

}
