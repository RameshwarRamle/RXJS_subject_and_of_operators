import { Component, OnInit } from '@angular/core';
import { OfService } from '../../services/of.service';


@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {

  skillsarr:string[] = [];
  constructor(private ofservice:OfService) { }

  ngOnInit(): void {

    this.ofservice.skillsarr$.subscribe(s => {
      this.skillsarr.push(s);
    })
  }

}
