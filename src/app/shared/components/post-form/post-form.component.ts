import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { Ipost } from '../../const/interface';
import { NgForm } from '@angular/forms';
import { Output } from '@angular/core';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss'],
})
export class PostFormComponent implements OnInit {
  @ViewChild('postform') postform!: NgForm;

  @Output() addpost = new EventEmitter<Ipost>();

  @Input() selectedpost!: Ipost;

  @Output() updatepost = new EventEmitter<Ipost>()

  isineditmode: boolean = false;

  constructor() {}

  ngOnInit(): void {}

  onsubmit() {
    let new_post = { ...this.postform.value, id: Date.now() };

    this.addpost.emit(new_post);

    this.postform.reset();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['selectedpost'] && this.selectedpost) {
      this.isineditmode = true;

      setTimeout(() => {
        this.postform.form.patchValue({
          title: this.selectedpost.title,
          body: this.selectedpost.body,
          userId: this.selectedpost.userId,
        });
      });
    }
  }

  onUpdate(){
    let update_post = {...this.postform.value, id:this.selectedpost.id}
    this.updatepost.emit(update_post)

    this.postform.reset()
  }
}
