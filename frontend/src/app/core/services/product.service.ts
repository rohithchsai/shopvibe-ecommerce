import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Product } from '../models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = environment.apiUrl;
  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<Product[]>> { return this.http.get<ApiResponse<Product[]>>(`${this.api}/products`); }
  getById(id: number): Observable<ApiResponse<Product>> { return this.http.get<ApiResponse<Product>>(`${this.api}/products/${id}`); }
  getByCategory(catId: number): Observable<ApiResponse<Product[]>> { return this.http.get<ApiResponse<Product[]>>(`${this.api}/products/category/${catId}`); }
  getFeatured(): Observable<ApiResponse<Product[]>> { return this.http.get<ApiResponse<Product[]>>(`${this.api}/products/featured`); }
  search(q: string): Observable<ApiResponse<Product[]>> { return this.http.get<ApiResponse<Product[]>>(`${this.api}/products/search?q=${q}`); }

  // Admin
  getAllAdmin(): Observable<ApiResponse<Product[]>> { return this.http.get<ApiResponse<Product[]>>(`${this.api}/admin/products`); }
  create(p: any): Observable<ApiResponse<Product>> { return this.http.post<ApiResponse<Product>>(`${this.api}/admin/products`, p); }
  update(id: number, p: any): Observable<ApiResponse<Product>> { return this.http.put<ApiResponse<Product>>(`${this.api}/admin/products/${id}`, p); }
  delete(id: number): Observable<ApiResponse<any>> { return this.http.delete<ApiResponse<any>>(`${this.api}/admin/products/${id}`); }
}
