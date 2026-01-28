import { Component, OnInit, ViewChild, SimpleChanges} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../const/interface';
import { EventEmitter } from '@angular/core';
import { Output } from '@angular/core';
import { Input } from '@angular/core';
import { OnChanges } from '@angular/core';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent implements OnInit, OnChanges {
  @ViewChild('signupform') signupform!: NgForm;

  @Output() addstd = new EventEmitter<Istudent>();

  @Input() editstudent!: Istudent;

  @Output() updatestd = new EventEmitter<Istudent>()

  isineditmode: boolean = false;
  constructor() {}

  ngOnInit(): void {}

  onAddstudent() {
    if (this.signupform.valid) {
      this.addstd.emit({ ...this.signupform.value, id: Date.now().toString() });
      this.signupform.reset()
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['editstudent'] && this.editstudent) {
      this.isineditmode = true;

      setTimeout(() => {
        this.signupform.form.patchValue({
          fname: this.editstudent.fname,
          lname: this.editstudent.lname,
          email: this.editstudent.email,
          contact: this.editstudent.contact
        });
      });
    }
  }


  onUpdatestudent(){
    let update_obj = {...this.signupform.value, id:this.editstudent.id}

    this.updatestd.emit(update_obj)

    this.signupform.reset()
  }
}
