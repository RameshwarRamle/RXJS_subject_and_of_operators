import { Component, OnInit } from '@angular/core';
import { OfService } from '../../services/of.service';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../const/interface';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.scss']
})
export class PostComponent implements OnInit {

  postsarr : Ipost[] = []
  constructor(private ofservice:OfService, private postservice : PostService) { }

  ngOnInit(): void {

    // this.ofservice.of$.subscribe(num => {
    //   if(num % 2 === 0){
    //     console.log(num)
    //   }
    // })


    // this.ofservice.of$.subscribe(num => {
    //   if(num % 2 !== 0){
    //     console.log(num)
    //   }
    // })


    this.ofservice.ofEven$.subscribe(num =>{
      console.log(num)
    })




    this.postservice.getallposts().subscribe(posts => {
      this.postsarr = posts;
    })
  
    

  }

}
