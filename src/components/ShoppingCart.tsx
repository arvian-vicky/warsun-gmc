import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useCart } from '../context/CartContext';
import { rupiah } from '../utils/rupiah';

interface CustomerForm {
  name: string;
  email: string;
  phone: string;
}

const fields: { name: keyof CustomerForm; label: string; type: string }[] = [
  { name: 'name', label: 'Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
];

export default function ShoppingCart() {
  const { items, total, add, remove } = useCart();
  const [customer, setCustomer] = useState<CustomerForm>({ name: '', email: '', phone: '' });

  // Tombol checkout aktif hanya kalau semua field terisi
  const isValid = Object.values(customer).every((value) => value.trim() !== '');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) =>
    setCustomer({ ...customer, [e.target.name]: e.target.value });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isValid) return;
    alert(`Hatur nuhun, ${customer.name}! Total pesanan: ${rupiah(total)}`);
  };

  if (items.length === 0) return <h4 style={{ marginTop: '1rem' }}>Cart is Empty</h4>;

  return (
    <>
      {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={`/img/products/${item.img}`} alt={item.name} />
          <div className="item-detail">
            <h3>{item.name}</h3>
            <div className="item-price">
              <span>{rupiah(item.price)}</span> &times;
              <button className="btn-remove" onClick={() => remove(item.id)}>&minus;</button>
              <span>{item.quantity}</span>
              <button className="btn-add" onClick={() => add(item)}>&#43;</button> &#61;
              <span> {rupiah(item.total)}</span>
            </div>
          </div>
        </div>
      ))}

      <h4>Total : <span>{rupiah(total)}</span></h4>

      <div className="form-container">
        <form id="checkoutForm" onSubmit={handleSubmit}>
          <h5>Customer Detail</h5>
          {fields.map((field) => (
            <label htmlFor={field.name} key={field.name}>
              <span>{field.label}</span>
              <input type={field.type} name={field.name} id={field.name} value={customer[field.name]} onChange={handleChange} autoComplete="off" />
            </label>
          ))}
          <button type="submit" className={`checkout-button${isValid ? '' : ' disabled'}`} disabled={!isValid}>
            Checkout
          </button>
        </form>
      </div>
    </>
  );
}
