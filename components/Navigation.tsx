'use client';

import { useState } from 'react';

interface NavigationProps {
  onSectionChange: (section: string) => void;
}

export default function Navigation({ onSectionChange }: NavigationProps) {
  const [activeSection, setActiveSection] = useState('about');

  const handleClick = (section: string) => {
    setActiveSection(section);
    onSectionChange(section);
  };

  const navItems = [
    { id: 'about', label: 'À Propos 🌟' },
    { id: 'projects', label: 'Projets 🎨' },
    { id: 'skills', label: 'Compétences 💡' },
    { id: 'contact', label: 'Contact 💌' },
  ];

  return (
    <nav className="navigation">
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`nav-btn ${activeSection === item.id ? 'active' : ''}`}
          onClick={() => handleClick(item.id)}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
