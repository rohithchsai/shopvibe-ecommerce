export interface User {
  id?: number; username: string; email: string;
  firstName?: string; lastName?: string; phone?: string;
  role: string; active?: boolean;
}
export interface AuthResponse {
  token: string; username: string; role: string;
  email: string; firstName: string; lastName: string;
}
export interface Category {
  id?: number; name: string; description?: string;
  imageUrl?: string; active?: boolean;
}
export interface Product {
  id?: number; name: string; description?: string; price: number;
  imageUrl?: string; stockQuantity: number; featured?: boolean;
  active?: boolean; rating?: number; reviewCount?: number;
  category?: Category; categoryId?: number;
}
export interface ApiResponse<T> { success: boolean; message: string; data: T; }
export interface CartItem { product: Product; quantity: number; }
