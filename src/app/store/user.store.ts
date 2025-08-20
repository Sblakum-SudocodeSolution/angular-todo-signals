import { inject, signal } from '@angular/core';
import { IUser } from '../interface/user.interface';
import { Api } from '../services/api';
import { ToastrService } from 'ngx-toastr';

export class UserStore {
  users = signal<IUser[]>([]);
  api = inject(Api);
  toaster = inject(ToastrService);

  constructor() {
    this.loadUser();
  }

  loadUser() {
    this.api.getUser().subscribe((res) => {
      this.users.set(res);
    });
  }

  addUser(user: IUser) {
    this.api.addUser(user).subscribe((result) => {
      this.users.update((users) => {
        user.id = result.id;
        return [...users, user];
      });
      this.toaster.success('User added!!!');
    });
  }

  updateUser(user: IUser) {
    this.api.updateUser(user).subscribe(() => {
      this.users.update((users) => {
        return users.map((u) => {
          if (u.id === user.id) {
            return user;
          }
          return u;
        });
      });

      this.toaster.success('User updated!!!');
    });
  }

  deleteUser(user: IUser) {
    this.api.deleteUser(user).subscribe(() => {
      this.users.update((users) => {
        return users.filter((u) => u.id !== user.id);
      });
      this.toaster.error('User deleted!!!');
    });
  }
}
