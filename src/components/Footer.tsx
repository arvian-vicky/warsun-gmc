import Icon from './Icon';

export default function Footer() {
  return (
    <footer>
      <div className="socials">
        {['instagram', 'twitter', 'facebook'].map((name) => (
          <a href="#" key={name} aria-label={name}><Icon name={name} /></a>
        ))}
      </div>
      <div className="links">
        <a href="#home">Home</a>
        <a href="#about">Tentang Kami</a>
        <a href="#menu">Menu</a>
        <a href="#contact">Kontak</a>
      </div>
      <div className="credit">
        <p>Created by <a href="#">Webgmc.id</a>. | &copy; 2026.</p>
      </div>
    </footer>
  );
}
