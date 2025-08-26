export interface ApiResponse {
  status: string;
  mensaje: any;
  page?: number;
  total?: number;
  limit?: number;
  search?: string | null;
  totalDocuments?: number;
  totalPages?: number;
}