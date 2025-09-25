import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './model/user';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserServiceService {
  private baseurl = 'http://localhost:8085/api/users';

  constructor(private http: HttpClient) {}

  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseurl}/register`, user);
  }

  login(user: User): Observable<User> {
    return this.http.post<User>('${this.baseurl}/login', user);
  }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(this.baseurl);
  }

  update(user: User): Observable<User> {
    return this.http.put<User>('${this.baseurl}/${user.id}', user);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>('${this.baseurl}/${id}');
  }
}
