import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = (): void => {
    logout();
    navigate('/books'); // Redirigir a books después de logout
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-brand">
          <Link to="/books">📚 Gestión de Libros</Link> {/* Link a /books */}
        </div>
        
        <div className="nav-links">
          {/* Siempre mostrar link a Books */}
          <Link to="/books">📖 Libros</Link>
          
          {isAuthenticated ? (
            <>
              <Link to="/books/new">➕ Agregar Libro</Link>
              <span>👤 {user?.nombre+' '+user?.apellido}</span>
              <button onClick={handleLogout} className="logout-btn">
                🚪 Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login">🔐 Iniciar Sesión</Link>
              <Link to="/register">📝 Registrarse</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;