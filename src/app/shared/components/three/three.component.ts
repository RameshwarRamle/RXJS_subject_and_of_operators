import { Component, OnInit } from '@angular/core';
import { UsernameService } from '../../services/username.service';

@Component({
  selector: 'app-three',
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss']
})
export class ThreeComponent implements OnInit {

  username!:string
  constructor(private usernameservice : UsernameService) { }

  ngOnInit(): void {

    this.usernameservice.usernameof$.subscribe(res=>{
      this.username = res
    })
  }

}
