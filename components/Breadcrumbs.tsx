'use client';

interface BreadcrumbsProps {
  currentSection: string;
}

const sectionNames: { [key: string]: string } = {
  about: 'À Propos',
  projects: 'Projets',
  skills: 'Compétences',
  contact: 'Contact',
};

export default function Breadcrumbs({ currentSection }: BreadcrumbsProps) {
  return (
    <div className="breadcrumbs">
      <span className="breadcrumb-item">🏠 Accueil</span>
      <span className="breadcrumb-separator">›</span>
      <span className="breadcrumb-item active">
        {sectionNames[currentSection] || 'À Propos'}
      </span>
    </div>
  );
}
