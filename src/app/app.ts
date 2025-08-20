import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { UserStore } from './store/user.store';
import { IUser } from './interface/user.interface';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  _fb = inject(FormBuilder);
  userForm!: FormGroup;
  userStore: UserStore;
  selectedUser!: IUser | null;

  constructor() {
    this.userForm = this._fb.group({
      name: ['', Validators.required],
      email: ['', Validators.required],
      age: ['', Validators.required],
      gender: ['', Validators.required],
    });
    this.userStore = new UserStore();
  }

  get formControls() {
    return this.userForm.controls;
  }

  onSave() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }
    let formValue = this.userForm.value;

    if (this.selectedUser) {
      formValue.id = this.selectedUser.id;
      this.userStore.updateUser(formValue);
    } else {
      this.userStore.addUser(formValue);
    }
    this.clearForm();
  }

  clearForm() {
    this.userForm.reset();
    this.selectedUser = null;
  }

  onUpdate(user: IUser) {
    this.userForm.patchValue(user);
    this.selectedUser = user;
  }

  onDelete(user: IUser) {
    let response = window.confirm('Are you want to sure delete this record');

    if (response == true) {
      this.userStore.deleteUser(user);
    }
  }
}
