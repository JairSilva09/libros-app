import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { bookService } from '../../services/bookService';
import type { Book } from '../../models/book.models';
import { useAuth } from '../../contexts/AuthContext';

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [deleteLoading, setDeleteLoading] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      loadBookData();
    }
  }, [id]);

  const loadBookData = async (): Promise<void> => {
    try {
      setLoading(true);
      const bookData = await bookService.getBookById(id!);
      setBook(bookData);
    } catch (error) {
      setError('Error al cargar los detalles del libro');
      console.error('Error loading book details:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (): Promise<void> => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este libro? Esta acción no se puede deshacer.')) {
      return;
    }

    try {
      setDeleteLoading(true);
      await bookService.deleteBook(id!);
      navigate('/books', { 
        state: { message: 'Libro eliminado exitosamente' } 
      });
    } catch (error) {
      setError('Error al eliminar el libro');
      console.error('Error deleting book:', error);
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleStatusChange = async (newStatus: 'disponible' | 'reservado'): Promise<void> => {
    if (!book || !id) return;

    try {
      const updatedBook = await bookService.updateBook(id, { 
        ...book, 
        estado: newStatus 
      });
      setBook(updatedBook);
    } catch (error) {
      setError('Error al actualizar el estado del libro');
      console.error('Error updating book status:', error);
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string): string => {
    return status === 'disponible' ? '#27ae60' : '#e74c3c';
  };

  const getStatusText = (status: string): string => {
    return status === 'disponible' ? 'Disponible' : 'Reservado';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando detalles del libro...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <div className="error-actions">
          <button onClick={loadBookData} className="btn-retry">
            Reintentar
          </button>
          <Link to="/books" className="btn-secondary">
            Volver a la lista
          </Link>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="not-found-container">
        <h2>Libro no encontrado</h2>
        <p>El libro que estás buscando no existe o ha sido eliminado.</p>
        <Link to="/books" className="btn-primary">
          Volver a la biblioteca
        </Link>
      </div>
    );
  }

  return (
    <div className="book-details-container">
      {/* Header con navegación */}
      <div className="details-header">
        <div className="breadcrumb">
          <Link to="/books" className="breadcrumb-link">
            ← Volver a la biblioteca
          </Link>
        </div>
        
        <div className="header-actions">
          <Link to={`/books/edit/${book._id}`} className="btn-edit">
            ✏️ Editar Libro
          </Link>
          <button 
            onClick={handleDelete} 
            disabled={deleteLoading}
            className="btn-delete"
          >
            {deleteLoading ? '⏳ Eliminando...' : '🗑️ Eliminar'}
          </button>
        </div>
      </div>

      {/* Tarjeta principal de detalles */}
      <div className="book-details-card">
        <div className="book-cover">
          <div className="cover-placeholder">
            📖
          </div>
          <div className="book-status-badge" style={{ backgroundColor: getStatusColor(book.estado) }}>
            {getStatusText(book.estado)}
          </div>
        </div>

        <div className="book-info">
          <h1 className="book-title">{book.titulo}</h1>
          <p className="book-author">por <strong>{book.autor}</strong></p>

          <div className="book-meta">
            <div className="meta-item">
              <span className="meta-label">Año de publicación:</span>
              <span className="meta-value">{book.anio_pub}</span>
            </div>
            
            <div className="meta-item">
              <span className="meta-label">Estado actual:</span>
              <span className="meta-value">
                <span 
                  className="status-indicator"
                  style={{ backgroundColor: getStatusColor(book.estado) }}
                ></span>
                {getStatusText(book.estado)}
              </span>
            </div>          
          </div>

          {/* Acciones de estado */}
          <div className="status-actions">
            <h3>Cambiar estado:</h3>
            <div className="status-buttons">
              <button
                onClick={() => handleStatusChange('disponible')}
                disabled={book.estado === 'disponible'}
                className={`status-btn ${book.estado === 'disponible' ? 'active' : ''}`}
              >
                🟢 Disponible
              </button>
              <button
                onClick={() => handleStatusChange('reservado')}
                disabled={book.estado === 'reservado'}
                className={`status-btn ${book.estado === 'reservado' ? 'active' : ''}`}
              >
                🔴 Reservado
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Información del sistema */}
      <div className="system-info-card">
        <h3>📊 Información del Sistema</h3>
        <div className="system-grid">
          <div className="system-item">
            <strong>ID del libro:</strong>
            <span>{book._id}</span>
          </div>
          <div className="system-item">
            <strong>Usuario actual:</strong>
            <span>{user?.nombre+' '+user?.apellido}</span>
          </div>
          <div className="system-item">
            <strong>Email:</strong>
            <span>{user?.email}</span>
          </div>
          <div className="system-item">
            <strong>Acciones disponibles:</strong>
            <span>Ver, Editar, Eliminar, Cambiar estado</span>
          </div>
        </div>
      </div>

      {/* Acciones rápidas */}
      <div className="quick-actions">
        <h3>⚡ Acciones Rápidas</h3>
        <div className="action-buttons">
          <Link to={`/books/edit/${book._id}`} className="btn-primary">
            ✏️ Editar Información
          </Link>
          <button 
            onClick={() => handleStatusChange(book.estado === 'disponible' ? 'reservado' : 'disponible')}
            className="btn-secondary"
          >
            🔄 {book.estado === 'disponible' ? 'Reservar Libro' : 'Marcar como Disponible'}
          </button>
          <Link to="/books/new" className="btn-outline">
            📖 Agregar Otro Libro
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;