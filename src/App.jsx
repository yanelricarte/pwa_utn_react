import { useState } from 'react'
import './App.css'
import Header from './componentes/header/Header'
import Footer from './componentes/footer/Footer'
import Seccion from './componentes/seccion/Seccion'
import ListaCasas from './componentes/casas/ListaCasas'
import Menu from './componentes/menu/Menu'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ListaPersonajes from './componentes/personajes/ListaPersonajes'
import DetallePersonaje from './componentes/personajes/DetallePersonaje'

function App() {

  return (
    <Router>
      <Header />
      <Menu />
      <main>
        <Routes>
          <Route path="/" element={<Seccion />} />
          <Route path="/casas" element={<ListaCasas />} />
          <Route path="/personajes" element={<ListaPersonajes />} />
          <Route path="/DetallePersonaje/:id" element={<DetallePersonaje />} />


        </Routes>
      </main>
      <Footer />
    </Router>
  )
}

export default App
