import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-user',
  imports: [CommonModule, ReactiveFormsModule,],
  templateUrl: './add-user.html',
  styleUrl: './add-user.scss',
})
export class AddUser {
  userForm!: FormGroup;

  isEditMode = false;
  isViewMode = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {

    this.userForm = this.fb.group({

      name: ['', [
        Validators.required,
        Validators.minLength(2)
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      phone: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]],

      role: ['', Validators.required]

    });

    if (this.isViewMode) {
      this.userForm.disable();
    }
  }

  get f() {
    return this.userForm.controls;
  }

  onSubmit(): void {

    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const userData = this.userForm.getRawValue();

    console.log('User Data:', userData);

    // Call your Add User API here.
  }

  onReset(): void {
    this.userForm.reset({
      name: '',
      email: '',
      phone: '',
      role: ''
    });
  }

  onCancel(): void {
    // Navigate back to User List
    // Example:
    // this.router.navigate(['/users']);
  }

}
