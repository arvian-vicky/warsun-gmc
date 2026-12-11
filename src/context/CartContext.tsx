import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { CartItem, Product } from '../types';

type CartAction = { type: 'add'; product: Product } | { type: 'remove'; id: number };

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  if (action.type === 'add') {
    const exists = items.some((item) => item.id === action.product.id);
    if (!exists) return [...items, { ...action.product, quantity: 1, total: action.product.price }];
    return items.map((item) =>
      item.id === action.product.id
        ? { ...item, quantity: item.quantity + 1, total: item.price * (item.quantity + 1) }
        : item
    );
  }
  // remove: kurangi 1, hapus kalau quantity jadi 0
  return items
    .map((item) =>
      item.id === action.id ? { ...item, quantity: item.quantity - 1, total: item.price * (item.quantity - 1) } : item
    )
    .filter((item) => item.quantity > 0);
}

interface CartContextValue {
  items: CartItem[];
  quantity: number;
  total: number;
  add: (product: Product) => void;
  remove: (id: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const quantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce((sum, item) => sum + item.total, 0);

  const value: CartContextValue = {
    items,
    quantity,
    total,
    add: (product) => dispatch({ type: 'add', product }),
    remove: (id) => dispatch({ type: 'remove', id }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart harus dipakai di dalam <CartProvider>');
  return ctx;
}
