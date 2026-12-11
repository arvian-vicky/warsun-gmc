import { menuItems } from '../data/products';

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <h2><span>Menu</span> Kami</h2>
      <p>Rasakeun nikmatna rupa-rupa kadaharan khas Sunda. Sadaya diolah tina bahan seger jeung resep karuhun anu ngajaga rasa asli na.</p>
      <div className="row">
        {menuItems.map((menu) => (
          <div className="menu-card" key={menu.name}>
            <img src={`/img/menu/${menu.img}`} alt={menu.name} className="menu-card-img" />
            <h3 className="menu-card-title">{menu.name}</h3>
            <p className="menu-card-price">{menu.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
