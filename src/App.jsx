import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/pages/home';
import ProductCard from './components/ProductCard';
import Container from './components/Container';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductCard/>} />
      </Routes>
    </BrowserRouter>
  );
}