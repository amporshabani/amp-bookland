export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface PaginatedResponse<T> {
  success: boolean;
  results: number;
  totalItems: number;
  totalPages: number;
  currentPage: number;
  data: T;
}

export interface User {
  _id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: "USER" | "ADMIN";
  createdAt?: string;
  updatedAt?: string;
}

export interface GetMeResponse {
  user: User;
  isProfileComplete: boolean;
}
