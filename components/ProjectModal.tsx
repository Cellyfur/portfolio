'use client';

import { useEffect } from 'react';

interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  details?: string;
  link?: string;
  technologies?: string[];
  date?: string;
}

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    // Empêcher le scroll du body quand le modal est ouvert
    document.body.style.overflow = 'hidden';
    
    // Fermer avec la touche Escape
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    
    window.addEventListener('keydown', handleEscape);
    
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
        
        {project.image && (
          <div className="modal-image">
            <img src={project.image} alt={project.title} />
          </div>
        )}
        
        <div className="modal-body">
          <h2 className="modal-title">{project.title}</h2>
          
          {project.date && (
            <div className="modal-date">
              📅 {project.date}
            </div>
          )}
          
          <div className="modal-tags">
            {project.tags.map((tag, i) => (
              <span key={i} className="modal-tag">{tag}</span>
            ))}
          </div>
          
          <div className="modal-description">
            <h3>📝 Description</h3>
            <p>{project.description}</p>
          </div>
          
          {project.details && (
            <div className="modal-details">
              <h3>✨ Détails</h3>
              <p style={{ whiteSpace: 'pre-wrap' }}>{project.details}</p>
            </div>
          )}
          
          {project.technologies && project.technologies.length > 0 && (
            <div className="modal-technologies">
              <h3>🛠️ Technologies</h3>
              <div className="modal-tech-list">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="modal-tech-item">{tech}</span>
                ))}
              </div>
            </div>
          )}
          
          {project.link && (
            <div className="modal-link">
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="modal-link-btn"
              >
                🔗 Voir le projet
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
