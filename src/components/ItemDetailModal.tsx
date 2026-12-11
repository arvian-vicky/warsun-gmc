import Icon from './Icon';
import { useCart } from '../context/CartContext';
import { rupiah } from '../utils/rupiah';
import type { Product } from '../types';

interface ItemDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function ItemDetailModal({ product, onClose }: ItemDetailModalProps) {
  const { add } = useCart();
  if (!product) return null;

  return (
    // klik di luar modal-container -> tutup
    <div className="modal" style={{ display: 'flex' }} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-container">
        <a href="#" className="close-icon" onClick={(e) => { e.preventDefault(); onClose(); }} aria-label="Tutup">
          <Icon name="x" />
        </a>
        <div className="modal-content">
          <img src={`/img/products/${product.img}`} alt={product.name} />
          <div className="product-content">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <div className="product-price">{rupiah(product.price)}</div>
            <a href="#" onClick={(e) => { e.preventDefault(); add(product); onClose(); }}>
              <Icon name="shopping-cart" /> <span>Add to cart</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
