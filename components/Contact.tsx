'use client';

import { FormEvent, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert('Merci pour votre message ! ☕✨\n(Ceci est une démo - le formulaire ne fonctionne pas réellement)');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="section">
      <div className="card">
        <h2 className="card-title">💌 Restons en Contact</h2>
        <div className="card-content">
          <p style={{ marginBottom: '2rem' }}>
            Une question ? Un projet ? Ou juste envie de discuter autour d&apos;un café virtuel ? N&apos;hésitez pas à me contacter !
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Votre Nom ✨</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Jean Dupont"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email 📧</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="jean@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message 💭</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Votre message ici..."
              />
            </div>

            <button type="submit" className="submit-btn">
              Envoyer 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
