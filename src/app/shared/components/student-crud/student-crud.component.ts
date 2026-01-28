import { Component, OnInit } from '@angular/core';
import { studentarr } from '../../model/student';
import { Istudent } from '../../const/interface';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student-crud',
  templateUrl: './student-crud.component.html',
  styleUrls: ['./student-crud.component.scss']
})
export class StudentCrudComponent implements OnInit {

  constructor(private _snackBar : MatSnackBar) { }

  ngOnInit(): void {
  }

  studentarr:Istudent[] = studentarr

  selectedstudent!:Istudent

  addnewstudent(std:Istudent){
    this.studentarr.unshift(std)

    this._snackBar.open(`Student with id ${std.id} created successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }


  onRemovestudent(id:string){
    let getindex = this.studentarr.findIndex(std => std.id === id)
    this.studentarr.splice(getindex, 1)

    this._snackBar.open(`Student with id ${id} deleted successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

  onEditstudent(std:Istudent){
    this.selectedstudent = {...std}
    
  }

  onupdatedstudent(std:Istudent){
    let getindex = this.studentarr.findIndex(s => s.id === std.id)

    this.studentarr[getindex] = {...std}

    this._snackBar.open(`Student with id ${std.id} updated successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }
}
