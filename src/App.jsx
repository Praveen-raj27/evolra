
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Restora from './pages/Restora';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/restora" element={<Restora />} />
    </Routes>
  );
}

export default App;
