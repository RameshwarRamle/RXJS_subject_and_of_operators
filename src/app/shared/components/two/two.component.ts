import { Component, OnInit } from '@angular/core';
import { UsernameService } from '../../services/username.service';

@Component({
  selector: 'app-two',
  templateUrl: './two.component.html',
  styleUrls: ['./two.component.scss']
})
export class TwoComponent implements OnInit {

  username!:string
  constructor(private usernameservice : UsernameService) { }

  ngOnInit(): void {
    this.usernameservice.usernameof$.subscribe(res => {
      this.username = res
    })
  }

}
