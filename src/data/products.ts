import type { MenuItem, Product } from '../types';

export const products: Product[] = [
  { id: 1, name: 'Sate Ayam', img: '1.jpg', price: 25000, description: 'Sate ayam bakar arang dengan bumbu kacang kental dan kecap manis.' },
  { id: 2, name: 'Nasi Goreng', img: '2.jpg', price: 15000, description: 'Nasi goreng kampung dengan telur, kerupuk, dan acar segar.' },
  { id: 3, name: 'Rendang Daging', img: '3.jpg', price: 25000, description: 'Daging sapi dimasak lama dengan santan dan rempah sampai empuk.' },
  { id: 4, name: 'Bubur Sumsum', img: '4.jpg', price: 20000, description: 'Bubur tepung beras lembut disiram kinca gula aren.' },
  { id: 5, name: 'Gado Gado', img: '5.jpg', price: 15000, description: 'Sayuran rebus, tahu, tempe, dan lontong dengan saus kacang.' },
  { id: 6, name: 'Pisang Goreng', img: '6.jpg', price: 15000, description: 'Pisang matang digoreng renyah, cocok teman ngopi sore.' },
  { id: 7, name: 'Klepon', img: '7.jpg', price: 12000, description: 'Bola ketan isi gula merah cair, dibalur kelapa parut.' },
  { id: 8, name: 'Wedang Jahe', img: '8.jpg', price: 8000, description: 'Minuman jahe hangat dengan gula aren dan serai.' },
  { id: 9, name: 'Es Teh Manis', img: '9.jpg', price: 3000, description: 'Teh melati diseduh pekat, disajikan dingin dan manis.' },
];

export const menuItems: MenuItem[] = [
  { name: 'Nasi Goreng', img: 'nasi-goreng.jpg', price: 'IDR 15K' },
  { name: 'Sate Ayam', img: 'Sate-Ayyam (1).jpg', price: 'IDR 25K' },
  { name: 'Gado Gado', img: 'gado-gadoo.jpg', price: 'IDR 15K' },
  { name: 'Bubur Sumsum', img: 'bubur-sumsumm.jpg', price: 'IDR 12K' },
  { name: 'Klepon', img: 'varian-klepon.jpg', price: 'IDR 10K' },
  { name: 'Pisang Goreng', img: 'p-goreng (1).jpg', price: 'IDR 15K' },
  { name: 'Rendang Daging', img: 'r-daging (1).jpg', price: 'IDR 25K' },
  { name: 'Wedang Jahe', img: 'w-jahe (1).jpg', price: 'IDR 8K' },
  { name: 'Es Teh Manis', img: 'teh-maniss (1).jpg', price: 'IDR 3K' },
];
