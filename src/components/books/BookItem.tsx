import React from 'react';
import type { Book } from '../../models/index';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onDelete }) => {
  const { isAuthenticated } = useAuth();
  
  const getStatusColor = (status: string): string => {
    return status === 'disponible' ? '#27ae60' : '#e74c3c';
  };

  const getStatusText = (status: string): string => {
    return status === 'disponible' ? 'Disponible' : 'Reservado';
  };

  const handleDeleteClick = (): void => {
    if (book._id) {
      onDelete(book._id);
    }
  };

  return (
    <div className="book-card">
      <div className="book-header">
        <h3 className="book-title">{book.titulo}</h3>
        <span 
          className="book-status"
          style={{ backgroundColor: getStatusColor(book.estado) }}
        >
          {getStatusText(book.estado)}
        </span>
      </div>

      <div className="book-details">
        <p className="book-author">
          <strong>Autor:</strong> {book.autor}
        </p>
        <p className="book-year">
          <strong>Año:</strong> {book.anio_pub}
        </p>
      </div>

      {/* Botones de acción - Solo para usuarios autenticados */}
      {isAuthenticated ? (
        <div className="book-actions">
          <Link to={`/books/${book._id}`} className="btn-view">
            👁️ Ver Detalles
          </Link>
          <Link to={`/books/edit/${book._id}`} className="btn-edit">
            ✏️ Editar
          </Link>
          <button onClick={handleDeleteClick} className="btn-delete">
            🗑️ Eliminar
          </button>
        </div>
      ) : (
        <div className="book-actions">
          <Link to={`/books/${book._id}`} className="btn-view">
            👁️ Ver Detalles
          </Link>
          <div className="login-prompt">
            <p>💡 Inicia sesión para gestionar libros</p>
            <Link to="/login" className="btn-login-prompt">
              🔐 Iniciar Sesión
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookItem;