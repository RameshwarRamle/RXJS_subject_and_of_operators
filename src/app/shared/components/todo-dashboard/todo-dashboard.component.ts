import { Component, OnInit } from '@angular/core';
import { todoarr } from '../../model/todo';
import { Itodo } from '../../const/interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GetConfirmComponent } from 'src/app/get-confirm/get-confirm.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss'],
})
export class TodoDashboardComponent implements OnInit {
  selectedtodo!: Itodo;
  constructor(
    private _snackBar: MatSnackBar,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {}

  todoarr: Itodo[] = todoarr;

  onaddtodo(todo: Itodo) {
    this.todoarr.unshift(todo);

    this._snackBar.open(
      `Todo with id ${todo.todoid} created successfully`,
      'close',
      {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 3000,
      },
    );
  }

  onRemovetodo(id: string) {
    const dialogRef = this.dialog.open(GetConfirmComponent, {
      width: '350px',
      disableClose: true,
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      console.log(result);
      if (result) {
        let getindex = this.todoarr.findIndex((todo) => todo.todoid === id);
        this.todoarr.splice(getindex, 1);
        this._snackBar.open(
          `todo with id ${id} is Removed successfully`,
          'close',
          {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000,
          },
        );
      }
    });
  }

  onEdittodo(todo: Itodo) {
    this.selectedtodo = { ...todo };
  }

  onUpdatetodo(todo: Itodo) {
    let getindex = this.todoarr.findIndex((t) => t.todoid === todo.todoid);

    this.todoarr[getindex] = { ...todo };

    this._snackBar.open(
      `Todo with id ${todo.todoid} updated successfully`,
      'close',
      {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 3000,
      },
    );
  }
}
