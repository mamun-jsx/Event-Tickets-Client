export interface CustomApiError extends Error {
  status?: number;
  data?: unknown;
}
