import type { User } from "./user.models";

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}