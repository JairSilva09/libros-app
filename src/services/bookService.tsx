import api from './api';
import type { Book } from '../models/index';

// Interface para la respuesta de libros
export interface BooksResponse {
  status: string;
  mensaje: Book[];
  page: number;
  total: number;
  limit: number;
  search: string | null;
  totalDocuments: number;
  totalPages: number;
}

export const bookService = {
  getAllBooks: async (): Promise<BooksResponse> => {
    const response = await api.get<BooksResponse>('/books');
    return response.data;
  },

  getBookById: async (id: string): Promise<Book> => {
    const response = await api.get<{ mensaje: Book }>(`/books/${id}`);
    return response.data.mensaje;
  },

  createBook: async (bookData: Omit<Book, '_id'>): Promise<Book> => {
    const response = await api.post<{ mensaje: Book }>('/books/create', bookData);
    return response.data.mensaje;
  },

  updateBook: async (id: string, bookData: Partial<Book>): Promise<Book> => {
    const response = await api.put<{ mensaje: Book }>(`/books/${id}`, bookData);
    return response.data.mensaje;
  },

  deleteBook: async (id: string): Promise<void> => {
    await api.delete(`/books/${id}`);
  }
};