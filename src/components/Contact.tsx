import type { FormEvent } from 'react';
import Icon from './Icon';

const inputs = [
  { icon: 'user', placeholder: 'nama' },
  { icon: 'mail', placeholder: 'email' },
  { icon: 'phone', placeholder: 'no hp' },
];

export default function Contact() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <section id="contact" className="contact">
      <h2><span>Kontak</span> Kami</h2>
      <p>Aya nu rék ditanyakeun atanapi rék pesen menu? Mangga hubungi kami — urang siap ngabantu kalayan sapaan ramah khas Sunda.</p>
      <div className="row">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862248!2d107.57311709235512!3d-6.903444341687889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a1f93d3e815b2!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1672408575523!5m2!1sen!2sid"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="map"
          title="Lokasi Warung Sunda"
        />
        <form onSubmit={handleSubmit}>
          {inputs.map((input) => (
            <div className="input-group" key={input.icon}>
              <Icon name={input.icon} />
              <input type="text" placeholder={input.placeholder} />
            </div>
          ))}
          <button type="submit" className="btn">kirim pesan</button>
        </form>
      </div>
    </section>
  );
}
