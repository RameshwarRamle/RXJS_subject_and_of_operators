import { Component, OnInit } from '@angular/core';
import { UsernameService } from '../../services/username.service';


@Component({
  selector: 'app-one',
  templateUrl: './one.component.html',
  styleUrls: ['./one.component.scss']
})
export class OneComponent implements OnInit {

  username!:string
  constructor(private usernameservice : UsernameService) { }

  ngOnInit(): void {
    this.usernameservice.usernameof$.subscribe(res => {
      this.username = res
    })
    
  }

}
