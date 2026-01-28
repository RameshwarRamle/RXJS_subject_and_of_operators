import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ViewChild } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { Itodo } from '../../const/interface';
import { Output } from '@angular/core';
import { Input } from '@angular/core';



@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  @ViewChild('todoform', { static: false }) todoform!: NgForm;


  isineditmode:boolean = false

  @Output() addtodo = new EventEmitter<Itodo>()

  @Input() onedittodo!:Itodo

  @Output() updatetodo = new EventEmitter<Itodo>()

  constructor() { }

  ngOnInit(): void {
  }

  onaddtodo(){
    let new_todo = {...this.todoform.value, todoid:Date.now().toString()}

    this.addtodo.emit(new_todo)
  }

   ngOnChanges(changes: SimpleChanges): void {
      if (changes['onedittodo'] && this.onedittodo) {
        this.isineditmode = true;
  
        setTimeout(() => {
          this.todoform.form.patchValue({
            todoitem: this.onedittodo.todoitem,
            
          });
        });
      }
    }


    onUpdate(){
      let update_obj = {...this.todoform.value, todoid:this.onedittodo.todoid}

      this.updatetodo.emit(update_obj)
    
      this.todoform.reset()
    }


}
