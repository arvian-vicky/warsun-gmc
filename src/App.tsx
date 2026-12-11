import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ItemDetailModal from './components/ItemDetailModal';
import type { Product } from './types';

export default function App() {
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);

  return (
    <CartProvider>
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Products onShowDetail={setDetailProduct} />
      <Contact />
      <Footer />
      <ItemDetailModal product={detailProduct} onClose={() => setDetailProduct(null)} />
    </CartProvider>
  );
}
