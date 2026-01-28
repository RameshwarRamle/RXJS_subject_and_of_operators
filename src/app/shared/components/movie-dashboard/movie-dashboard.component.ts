import { Component, OnInit } from '@angular/core';
import { moviesarr } from '../../model/movie';
import { Imovie } from '../../const/interface';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {

  constructor(private _snackBar: MatSnackBar) { }

  ngOnInit(): void {
  }

  moviesarr:Imovie[] = moviesarr

  editmovie!:Imovie


  onaddmovie(movie:Imovie){
    this.moviesarr.unshift(movie)
    console.log(moviesarr)

    this._snackBar.open(`movie with id ${movie.id} created successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

  onRemovemovie(id:number){
    let getindex = this.moviesarr.findIndex(m => m.id === id);
    this.moviesarr.splice(getindex, 1)

    this._snackBar.open(`movie with id ${id} deleted successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

  onEditmovie(movie:Imovie){
    this.editmovie = movie
  }

  onUpdatemovie(movie:Imovie){
    let getindex = this.moviesarr.findIndex(m => m.id === this.editmovie.id);

    this.moviesarr[getindex] = movie

    this._snackBar.open(`movie with id ${movie.id} updated successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

}
