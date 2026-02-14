import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './user-list.component';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserListService {
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl).pipe(
      catchError((error) => {
        console.error('Error while fetching users', error);
        return throwError(() => new Error('Failed to load users'));
      }),
    );
  }
}
