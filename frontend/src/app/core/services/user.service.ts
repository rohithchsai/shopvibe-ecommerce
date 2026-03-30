import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, User } from '../models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}
  getAll(): Observable<ApiResponse<User[]>> { return this.http.get<ApiResponse<User[]>>(`${this.api}/admin/users`); }
  delete(id: number): Observable<ApiResponse<any>> { return this.http.delete<ApiResponse<any>>(`${this.api}/admin/users/${id}`); }
  toggle(id: number): Observable<ApiResponse<User>> { return this.http.patch<ApiResponse<User>>(`${this.api}/admin/users/${id}/toggle`, {}); }
}
