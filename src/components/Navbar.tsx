import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Icon from './Icon';
import ShoppingCart from './ShoppingCart';
import { useCart } from '../context/CartContext';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'Tentang Kami' },
  { href: '#menu', label: 'Menu' },
  { href: '#products', label: 'Produk' },
  { href: '#contact', label: 'Kontak' },
];

export default function Navbar() {
  const { quantity } = useCart();
  const [navOpen, setNavOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const hamburgerRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const searchBtnRef = useRef<HTMLAnchorElement>(null);
  const searchFormRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const cartBtnRef = useRef<HTMLAnchorElement>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  // Klik di luar elemen -> tutup
  useEffect(() => {
    const handleClick = (e: globalThis.MouseEvent) => {
      // composedPath tetap berisi elemen yang sudah hilang dari DOM (misal item cart yang dihapus)
      const path = e.composedPath();
      const isOutside = (...els: (HTMLElement | null)[]) => els.every((el) => !el || !path.includes(el));
      if (isOutside(hamburgerRef.current, navRef.current)) setNavOpen(false);
      if (isOutside(searchBtnRef.current, searchFormRef.current)) setSearchOpen(false);
      if (isOutside(cartBtnRef.current, cartRef.current)) setCartOpen(false);
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const toggleSearch = (e: MouseEvent) => {
    e.preventDefault();
    setSearchOpen((open) => !open);
    searchInputRef.current?.focus();
  };

  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        Warung<span>Sunda</span>.
      </a>

      <div className={`navbar-nav${navOpen ? ' active' : ''}`} ref={navRef}>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>

      <div className="navbar-extra">
        <a href="#" id="search-button" ref={searchBtnRef} onClick={toggleSearch}>
          <Icon name="search" />
        </a>
        <a href="#" id="shopping-cart-button" ref={cartBtnRef} onClick={(e) => { e.preventDefault(); setCartOpen((open) => !open); }}>
          <Icon name="shopping-cart" />
          {quantity > 0 && <span className="quantity-badge">{quantity}</span>}
        </a>
        <a href="#" id="hamburger-menu" ref={hamburgerRef} onClick={(e) => { e.preventDefault(); setNavOpen((open) => !open); }}>
          <Icon name="menu" />
        </a>
      </div>

      <div className={`search-form${searchOpen ? ' active' : ''}`} ref={searchFormRef}>
        <input type="search" id="search-box" placeholder="search here..." ref={searchInputRef} />
        <label htmlFor="search-box">
          <Icon name="search" />
        </label>
      </div>

      <div className={`shopping-cart${cartOpen ? ' active' : ''}`} ref={cartRef}>
        <ShoppingCart />
      </div>
    </nav>
  );
}
