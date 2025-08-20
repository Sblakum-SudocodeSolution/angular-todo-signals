import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IUser } from '../interface/user.interface';

@Injectable({
  providedIn: 'root',
})
export class Api {
  http = inject(HttpClient);
  public url = 'http://localhost:3000';

  getUser() {
    return this.http.get<IUser[]>(`${this.url}/users`);
  }

  addUser(user: IUser) {
    return this.http.post<IUser>(`${this.url}/users`, user);
  }

  updateUser(user: IUser) {
    return this.http.put(`${this.url}/users/${user.id}`, user);
  }

  deleteUser(user: IUser) {
    return this.http.delete(`${this.url}/users/${user.id}`);
  }
}
