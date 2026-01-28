import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import{ tap } from 'rxjs/operators';
import { filter } from 'rxjs/operators';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class OfService {

  of$:Observable<number> = of(1,2,3,4,5,6,7,8,9,10)

  ofEven$ = this.of$.pipe(
    filter(num => num % 2 === 0)
  )


  skills$ = of("HTML","CSS","JS","TS","ANGULAR")

  skillsarr$ = this.skills$.pipe(
    map(skill => {
      return ` I love  ${skill}`
    })
  )


  constructor() { }
}
