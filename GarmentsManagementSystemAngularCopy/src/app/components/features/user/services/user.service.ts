import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { UserRequest } from '../models/user-request';
import { Observable } from 'rxjs';
import { UserResponse } from '../models/user-response';

@Injectable({
  providedIn: 'root',
})
export class UserService {

    private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/users`;

  // Create User
  create(request: UserRequest): Observable<UserResponse> {

    return this.http.post<UserResponse>(
      this.apiUrl,
      request
    );

  }

  // Update User
  update(
    id: number,
    request: UserRequest
  ): Observable<UserResponse> {

    return this.http.put<UserResponse>(
      `${this.apiUrl}/${id}`,
      request
    );

  }

  // Get User By Id
  getById(id: number): Observable<UserResponse> {

    return this.http.get<UserResponse>(
      `${this.apiUrl}/${id}`
    );

  }

  // Get All Users
  getAll(): Observable<UserResponse[]> {

    return this.http.get<UserResponse[]>(
      this.apiUrl
    );

  }

  // Delete User
  delete(id: number): Observable<string> {

    return this.http.delete(
      `${this.apiUrl}/${id}`,
      {
        responseType: 'text'
      }
    );

  }
}
