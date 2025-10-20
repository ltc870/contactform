import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent {

  form = new FormGroup({
    firstName: new FormControl('', {
      validators: [Validators.required],
    }),
    lastName: new FormControl(''),
    email: new FormControl('', {
      validators: [Validators.email, Validators.required],

    }),
    queryType: new FormControl(''),
    message: new FormControl(''),
    consent: new FormControl(false, {
      validators: [Validators.required],
    })
  });

  selectedRadio: string = '';

  setRadio(value: string) {
    const formattedValue = value
      .replace(/-/g, ' ')
      .replace(/\b\w/g, char => char.toUpperCase());
    this.form.get('queryType')?.setValue(formattedValue);
  }

  get emailIsInvalid() {
    return (
      this.form.controls.email.touched &&
      this.form.controls.email.dirty &&
      this.form.controls.email.invalid
    );
  }

  onSubmit() {
    console.log(this.form);
  }
}
