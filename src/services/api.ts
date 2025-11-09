import axios from 'axios';
import { API_BASE_URL, CURRENT_USER_ID } from '../constants/config';
import type {
  ApiResponse,
  Person,
  PaginatedResponse,
  LikeResponse,
  InteractionRequest,
} from '../types';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
  timeout: 10000,
});

// API Service
export const peopleApi = {
  // Get recommended people
  getRecommended: async (page: number = 1, perPage: number = 10) => {
    const response = await apiClient.get<
      ApiResponse<PaginatedResponse<Person>>
    >('/people/recommended', {
      params: {
        user_id: CURRENT_USER_ID,
        page,
        per_page: perPage,
      },
    });
    return response.data;
  },

  // Get liked people
  getLiked: async () => {
    const response = await apiClient.get<ApiResponse<Person[]>>(
      '/people/liked',
      {
        params: {
          user_id: CURRENT_USER_ID,
        },
      }
    );
    return response.data;
  },

  // Like a person
  likePerson: async (personId: number) => {
    const payload: InteractionRequest = {
      user_id: CURRENT_USER_ID,
    };
    const response = await apiClient.post<ApiResponse<LikeResponse>>(
      `/people/${personId}/like`,
      payload
    );
    return response.data;
  },

  // Dislike a person
  dislikePerson: async (personId: number) => {
    const payload: InteractionRequest = {
      user_id: CURRENT_USER_ID,
    };
    const response = await apiClient.post<ApiResponse<null>>(
      `/people/${personId}/dislike`,
      payload
    );
    return response.data;
  },
};
