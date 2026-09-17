import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import NavBar from './components/NavBar/NavBar';
import Home from './components/Home/Home';
import Sobre from './components/Sobre/Sobre';
import SerieForm from './components/SerieForm/SerieForm';
import SerieList from './components/SerieList/SerieList';

export default function App() {
  return (
    <Router future={{ v7_startTransition: true }}>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastrar" element={<SerieForm />} />
        <Route path="/editar/:id" element={<SerieForm />} />
        <Route path="/listar" element={<SerieList />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </Router>
  );
}