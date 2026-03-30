import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Category } from '../models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Category[]>> { return this.http.get<ApiResponse<Category[]>>(`${this.api}/categories`); }
  getById(id: number): Observable<ApiResponse<Category>> { return this.http.get<ApiResponse<Category>>(`${this.api}/categories/${id}`); }

  getAllAdmin(): Observable<ApiResponse<Category[]>> { return this.http.get<ApiResponse<Category[]>>(`${this.api}/admin/categories`); }
  create(c: any): Observable<ApiResponse<Category>> { return this.http.post<ApiResponse<Category>>(`${this.api}/admin/categories`, c); }
  update(id: number, c: any): Observable<ApiResponse<Category>> { return this.http.put<ApiResponse<Category>>(`${this.api}/admin/categories/${id}`, c); }
  delete(id: number): Observable<ApiResponse<any>> { return this.http.delete<ApiResponse<any>>(`${this.api}/admin/categories/${id}`); }
}
