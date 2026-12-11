import Icon from './Icon';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { rupiah } from '../utils/rupiah';
import type { Product } from '../types';

interface ProductsProps {
  onShowDetail: (product: Product) => void;
}

export default function Products({ onShowDetail }: ProductsProps) {
  const { add } = useCart();

  return (
    <section className="products" id="products">
      <h2><span>pesan Menu</span> Di Keranjang</h2>
      <p>Pilih kadaharan anu dipikaresep, tambahkeun kana keranjang, teras pesen ayeuna. Gampil, gancang, jeung ngeunah!</p>
      <div className="row">
        {products.map((item) => (
          <div className="product-card" key={item.id}>
            <div className="product-icons">
              <a href="#" onClick={(e) => { e.preventDefault(); add(item); }} aria-label={`Tambah ${item.name} ke keranjang`}>
                <Icon name="shopping-cart" />
              </a>
              <a href="#" className="item-detail-button" onClick={(e) => { e.preventDefault(); onShowDetail(item); }} aria-label={`Lihat detail ${item.name}`}>
                <Icon name="eye" />
              </a>
            </div>
            <div className="product-image">
              <img src={`/img/products/${item.img}`} alt={item.name} />
            </div>
            <div className="product-content">
              <h3>{item.name}</h3>
              <div className="product-stars">
                {Array.from({ length: 5 }, (_, i) => <Icon key={i} name="star" filled />)}
              </div>
              <div className="product-price"><span>{rupiah(item.price)}</span></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
