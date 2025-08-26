import React, { useState, useEffect } from 'react';
import { bookService} from '../../services/bookService';
import type { BooksResponse } from '../../services/bookService';
import type { Book } from '../../models/index';
import BookItem from './BookItem';
import { Link } from 'react-router-dom';
import  type{ ApiError } from '../../models/index';

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('todos');
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    limit: 10,
    totalPages: 1
  });

  useEffect(() => {
    loadBooks();
  }, []);

  const loadBooks = async (): Promise<void> => {
    try {
      setLoading(true);
      const response: BooksResponse = await bookService.getAllBooks();
      
      // Asegurarnos de que siempre trabajamos con un array
      const booksArray = Array.isArray(response.mensaje) ? response.mensaje : [];
      
      setBooks(booksArray);
      setPagination({
        page: response.page,
        total: response.total,
        limit: response.limit,
        totalPages: response.totalPages
      });
    } catch (error) {
      setError('Error al cargar los libros');
      console.error('Error loading books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string): Promise<void> => {
    if (window.confirm('¿Estás seguro de eliminar este libro?')) {
      try {
        await bookService.deleteBook(id);
        // Recargar la lista después de eliminar
        loadBooks();
      } catch (error: any) {
        setError(error.message);
        console.error('Error deleting book:', error.status);
      }
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setSearchTerm(e.target.value);
  };

  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setFilterStatus(e.target.value);
  };

  // Filtrar y buscar libros
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.autor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'todos' || book.estado === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando libros...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <button onClick={loadBooks} className="retry-btn">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <div className="book-list-header">
        <h1>📚 Biblioteca de Libros</h1>
        <Link to="/books/new" className="btn-primary">
          ➕ Agregar Nuevo Libro
        </Link>
      </div>

      {/* Información de paginación */}
      <div className="pagination-info">
        <span>Mostrando {filteredBooks.length} de {pagination.total} libros</span>
        <span>Página {pagination.page} de {pagination.totalPages}</span>
      </div>

      {/* Filtros y búsqueda */}
      <div className="filters-container">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por título o autor..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filter-box">
          <select
            value={filterStatus}
            onChange={handleFilterChange}
            className="filter-select"
          >
            <option value="todos">Todos los estados</option>
            <option value="disponible">Disponible</option>
            <option value="reservado">Reservado</option>
          </select>
        </div>

        <div className="books-count">
          {filteredBooks.length} libro{filteredBooks.length !== 1 ? 's' : ''} encontrado{filteredBooks.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Lista de libros */}
      <div className="books-grid">
        {filteredBooks.map(book => (
          <BookItem 
            key={book._id} 
            book={book} 
            onDelete={handleDelete}
          />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="empty-state">
          {books.length === 0 ? (
            <>
              <h3>No hay libros en la biblioteca</h3>
              <p>Comienza agregando el primer libro a tu colección.</p>
              <Link to="/books/new" className="btn-primary">
                Agregar Primer Libro
              </Link>
            </>
          ) : (
            <>
              <h3>No se encontraron libros</h3>
              <p>Intenta ajustar los filtros de búsqueda.</p>
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('todos');
                }}
                className="btn-secondary"
              >
                Limpiar Filtros
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BookList;