export interface ApiError {
  success: false;
  message: string;
  code: string;
  details?: unknown;
}