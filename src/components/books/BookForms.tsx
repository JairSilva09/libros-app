import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { bookService } from '../../services/bookService';
import type { Book } from '../../models/index';
import { useAuth } from '../../contexts/AuthContext';

interface BookFormProps {
  isEdit?: boolean;
}

const BookForm: React.FC<BookFormProps> = ({ isEdit = false }) => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user, isAuthenticated } = useAuth();
  
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');

  const [bookData, setBookData] = useState<Omit<Book, '_id'>>({
    titulo: '',
    autor: '',
    anio_pub: new Date().getFullYear().toString(), // Asegurar que es string
    estado: 'disponible'
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (isEdit && id) {
      loadBookData();
    }
  }, [isEdit, id, isAuthenticated, navigate]);

  const loadBookData = async (): Promise<void> => {
    try {
      setLoading(true);
      const book = await bookService.getBookById(id!);
      setBookData({
        titulo: book.titulo,
        autor: book.autor,
        anio_pub: book.anio_pub, // Usar el campo correcto
        estado: book.estado
      });
    } catch (error) {
      setError('Error al cargar los datos del libro');
      console.error('Error loading book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => {
    const { name, value } = e.target;
    
    setBookData(prev => ({
      ...prev,
      [name]: value // Siempre usar el valor directamente (ya es string)
    }));
  };

  const validateForm = (): boolean => {
    if (!bookData.titulo.trim()) {
      setError('El título es requerido');
      return false;
    }

    if (!bookData.autor.trim()) {
      setError('El autor es requerido');
      return false;
    }

    const year = parseInt(bookData.anio_pub);
    if (isNaN(year) || year < 1000 || year > new Date().getFullYear() + 5) {
      setError('El año de publicación debe ser válido');
      return false;
    }

    if (!bookData.estado) {
      setError('El estado es requerido');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      if (isEdit && id) {
        await bookService.updateBook(id, bookData);
        setSuccess('Libro actualizado exitosamente');
      } else {
        await bookService.createBook(bookData);
        setSuccess('Libro creado exitosamente');
      }

      setTimeout(() => {
        navigate('/books');
      }, 2000);

    } catch (error: any) {
      setError(error.message);
      console.error('Error saving book:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = (): void => {
    navigate('/books');
  };

  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 300 }, (_, i) => currentYear - 100 + i);

  if (loading && isEdit) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Cargando datos del libro...</p>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-header">
        <div>
          <h1>{isEdit ? '✏️ Editar Libro' : '📖 Agregar Nuevo Libro'}</h1>
          <p className="user-info">
            Usuario: <strong>{user?.nombre+' '+user?.apellido}</strong>
          </p>
        </div>
        <button onClick={handleCancel} className="btn-secondary">
          ← Volver a la lista
        </button>
      </div>

      <div className="form-card">
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            ✅ {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="titulo" className="form-label">
                Título del Libro *
              </label>
              <input
                type="text"
                id="titulo"
                name="titulo"
                value={bookData.titulo}
                onChange={handleChange}
                className="form-input"
                placeholder="Ingresa el título del libro"
                disabled={loading}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="autor" className="form-label">
                Autor *
              </label>
              <input
                type="text"
                id="autor"
                name="autor"
                value={bookData.autor}
                onChange={handleChange}
                className="form-input"
                placeholder="Ingresa el nombre del autor"
                disabled={loading}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="anio_pub" className="form-label"> 
                Año de Publicación *
              </label>
              <select
                id="anio_pub" 
                name="anio_pub" 
                value={bookData.anio_pub} 
                onChange={handleChange}
                className="form-select"
                disabled={loading}
                required
              >
                {yearOptions.map(year => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="estado" className="form-label">
                Estado *
              </label>
              <select
                id="estado"
                name="estado"
                value={bookData.estado}
                onChange={handleChange}
                className="form-select"
                disabled={loading}
                required
              >
                <option value="disponible">Disponible</option>
                <option value="reservado">Reservado</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn-cancel"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
            >
              {loading ? '⏳ Guardando...' : isEdit ? '💾 Actualizar Libro' : '📚 Crear Libro'}
            </button>
          </div>
        </form>
      </div>

      <div className="form-help">
        <h3>💡 Información del Sistema</h3>
        <div className="system-info">
          <div className="info-item">
            <strong>Usuario actual:</strong> {user?.nombre+' '+user?.apellido}
          </div>
          <div className="info-item">
            <strong>Email:</strong> {user?.email}
          </div>
          <div className="info-item">
            <strong>Acción:</strong> {isEdit ? 'Editando libro existente' : 'Creando nuevo libro'}
          </div>
          <div className="info-item">
            <strong>Año seleccionado:</strong> {bookData.anio_pub}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookForm;