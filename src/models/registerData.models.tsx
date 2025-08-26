import type { LoginCredentials } from "./loginCredentials.models";

export interface RegisterData extends LoginCredentials {
  nombre?: string;
  apellido?: string;
  confirmPassword?: string;
}