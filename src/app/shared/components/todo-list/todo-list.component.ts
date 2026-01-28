import { Component, OnInit } from '@angular/core';
import { Input } from '@angular/core';
import { Itodo } from '../../const/interface';
import { EventEmitter } from '@angular/core';
import { Output } from '@angular/core';


@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() todoarr!:Itodo[]

  @Output() removetodo = new EventEmitter<string>()

  @Output() edittodo = new EventEmitter<Itodo>()
  constructor() { }

  ngOnInit(): void {
  }


  onRemove(id:string){
    this.removetodo.emit(id)
  }

  onEdit(todo:Itodo){
    this.edittodo.emit(todo)
  }
}
