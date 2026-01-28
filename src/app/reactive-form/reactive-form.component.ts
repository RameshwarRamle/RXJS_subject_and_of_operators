import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Validators } from '@angular/forms';
import { FormArray } from '@angular/forms';
import { validators } from '../shared/model/validators';
import { nospacevalidation } from '../shared/model/nospacevalidation';
import { empidvalidators } from '../shared/model/empid';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.scss'],
})
export class ReactiveFormComponent implements OnInit {
  SignupForm!: FormGroup;

  genderarr: Array<string> = ['female', 'male', 'others'];

  constructor() {}

  ngOnInit(): void {
    this.CreateSignupform();

    this.setAddSame();

    this.formControls['isAddSame'].valueChanges.subscribe((res) => {
      if (res) {
        let currentadd = this.formControls['currentAddress'].value;
        this.formControls['permanentAddress'].patchValue(currentadd);
        this.formControls['permanentAddress'].disable();
      } else {
        this.formControls['permanentAddress'].enable();
        this.formControls['permanentAddress'].reset();
      }
    });
  }

  setAddSame() {
    this.formControls['currentAddress'].valueChanges.subscribe((res) => {
      console.log(this.formControls['currentAddress'].valid);
      if (this.formControls['currentAddress'].valid) {
        this.formControls['isAddSame'].enable();
      } else {
        this.formControls['isAddSame'].disable();
        this.formControls['isAddSame'].reset();
      }
    });
  }

  CreateSignupform() {
    this.SignupForm = new FormGroup({
      username: new FormControl(
        null,
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(validators.usernamechar),
          nospacevalidation.nospace,
        ],
        [],
      ),
      email: new FormControl(
        null,
        [Validators.required, Validators.pattern(validators.emailpattern)],
        [],
      ),

      empId: new FormControl(
        null,
        [Validators.required, empidvalidators.empIdvalid],
        [],
      ),

      gender: new FormControl('female'),

      skills: new FormArray([new FormControl('JS')], [Validators.required]),

      currentAddress: new FormGroup({
        country: new FormControl(null, [Validators.required]),
        state: new FormControl(null, [Validators.required]),
        city: new FormControl(null, [Validators.required]),
        pincode: new FormControl(null, [Validators.required]),
      }),

      permanentAddress: new FormGroup({
        country: new FormControl(null, [Validators.required]),
        state: new FormControl(null, [Validators.required]),
        city: new FormControl(null, [Validators.required]),
        pincode: new FormControl(null, [Validators.required]),
      }),

      isAddSame: new FormControl({ value: false, disabled: true }),

      elements: new FormArray([
        new FormGroup({
          fullname: new FormControl(null, [Validators.required]),
          relationship: new FormControl(null, [Validators.required]),
          citisionship: new FormControl(null, [Validators.required]),
        }),
      ]),
    });
  }

  get formControls() {
    return this.SignupForm.controls;
  }

  get username() {
    return this.SignupForm.get('username') as FormControl;
  }

  get skillsarr() {
    return this.SignupForm.get('skills') as FormArray;
  }

  get elementsarr() {
    return this.SignupForm.get('elements') as FormArray;
  }

  onsubmit() {
    if (this.SignupForm.valid) {
      // console.log(this.SignupForm.value);
      console.log(this.SignupForm.getRawValue());
      this.SignupForm.reset();
    }
  }

  onaddskill() {
    if (this.skillsarr.valid) {
      let control = new FormControl(null, [Validators.required]);
      this.skillsarr.push(control);
    }
  }

  onRemove(i: number) {
    this.skillsarr.removeAt(i);
  }

  onaddelement() {
    if (this.elementsarr.valid) {
      let elementFormGroup = new FormGroup({
        fullname: new FormControl('', Validators.required),
        relationship: new FormControl('', Validators.required),
        citisionship: new FormControl('', Validators.required),
      });
      this.elementsarr.push(elementFormGroup);
    }
  }
}
