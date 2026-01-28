import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../const/interface';
import { Input } from '@angular/core';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  @Input() studentarr!:Istudent[]

  @Output() removeid = new EventEmitter<string>()

  @Output() editstd = new EventEmitter<Istudent>()
  constructor() { }

  ngOnInit(): void {
  }

  onRemove(id:string){
    this.removeid.emit(id)
  }

  onEdit(std:Istudent){ 
    this.editstd.emit(std)
  }
}
