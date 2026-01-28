import { Component, ViewChild } from '@angular/core';
import { OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UsernameService } from './shared/services/username.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Machine_Test';

  @ViewChild('userform') userform!: NgForm

  constructor(private usernameservice : UsernameService) { }
  ngOnInit(): void {
    
  }


  onSubmit(){
    if(this.userform.valid){
      let val = this.userform.value
      console.log(val)
      this.usernameservice.usernameof$.next(val.username)   
      this.userform.reset()
    }
  }

}
