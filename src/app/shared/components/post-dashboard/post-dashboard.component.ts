import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../const/interface';
import { posts } from '../../model/posts';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {

  toeditpost!:Ipost
  constructor(private _snackBar:MatSnackBar) { }

  ngOnInit(): void {
  }

  postarr:Ipost[] = posts

  onaddpost(post:Ipost){
    this.postarr.unshift(post)

    this._snackBar.open(`post with id ${post.id} updated successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

  onRemovepost(id:number){
    
    let getindex = this.postarr.findIndex(p => p.id === id);

    this.postarr.splice(getindex, 1)

    this._snackBar.open(`post with id ${id} removed successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

  onEditpost(post:Ipost){
    this.toeditpost = post
  }

  onUpdatepost(post:Ipost){
    let getindex = this.postarr.findIndex(p => p.id === post.id)

    this.postarr[getindex] = post

    this._snackBar.open(`post with id ${post.id} updated successfully`, "close", {
      horizontalPosition:"left",
      verticalPosition:"top",
      duration:3000
    })
  }

}
