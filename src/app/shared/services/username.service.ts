import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsernameService {

 usernameof$ : Subject<string> = new Subject<string>()
  constructor() { }
}
