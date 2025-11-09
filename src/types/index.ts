// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Person Types
export interface Person {
  id: number;
  name: string;
  age: number;
  pictures: string[];
  location: string;
  likes_count: number;
  created_at: string;
  updated_at: string;
}

// Paginated Response
export interface PaginatedResponse<T> {
  current_page: number;
  data: T[];
  first_page_url: string;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}

// Interaction Types
export interface LikeResponse {
  target_person: Person;
  is_match: boolean;
}

export interface InteractionRequest {
  user_id: number;
}
