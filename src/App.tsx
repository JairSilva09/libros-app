import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/layout/Header';
import PrivateRoute from './components/layout/PrivateRoute';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import BookList from './components/books/BookList';
import BookForm from './components/books/BookForms';
import BookDetails from './components/books/BookDetails';
import './App.css';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Header />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/books" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              <Route path="/books" element={<BookList />} />
              
              <Route path="/books/new" element={
                <PrivateRoute>
                  <BookForm />
                </PrivateRoute>
              } />
              
              <Route path="/books/:id" element={
                <PrivateRoute>
                  <BookDetails />
                </PrivateRoute>
              } />
              
              <Route path="/books/edit/:id" element={
                <PrivateRoute>
                  <BookForm isEdit={true} />
                </PrivateRoute>
              } />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;