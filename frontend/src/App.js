import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Detail from './pages/Detail';

export default function App(){
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">Plataforma de Noticias</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/news/:id" element={<Detail/>} />
        </Routes>
      </main>
      <footer className="footer">© {new Date().getFullYear()} Noticias</footer>
    </div>
  );
}
