'use client';

import { useEffect, useState } from 'react';
import { getAllProjects, Project } from '@/lib/projectService';
import ProjectModal from './ProjectModal';

// Projets par défaut (fallback)
const defaultProjects: Project[] = [
    {
        id: '1',
        title: '🌸 Projet Flora',
        description: 'Une application pour suivre et prendre soin de ses plantes d\'intérieur',
        tags: ['React', 'Design', 'Mobile'],
    },
    {
        id: '2',
        title: '📚 BookNook',
        description: 'Un espace cozy pour partager ses lectures et découvertes littéraires',
        tags: ['Vue.js', 'Community'],
    },
    {
        id: '3',
        title: '☕ CoffeeTime',
        description: 'Guide interactif des meilleurs cafés de la ville',
        tags: ['Maps API', 'UX Design'],
    },
    {
        id: '4',
        title: '🎨 Creative Studio',
        description: 'Portfolio interactif pour artistes et créatifs',
        tags: ['Three.js', 'Animation'],
    },
];

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>(defaultProjects);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);

    useEffect(() => {
        loadProjects();
    }, []);

    const loadProjects = async () => {
        try {
            setIsLoading(true);
            const fetchedProjects = await getAllProjects();

            if (fetchedProjects.length > 0) {
                setProjects(fetchedProjects);
            }
        } catch (error) {
            console.error('Erreur chargement projets:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) {
        return (
            <div className="section">
                <div className="project-grid">
                    <p style={{ textAlign: 'center', color: 'var(--medium-brown)' }}>
                        ☕ Chargement des projets...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="section">
                <div className="project-grid">
                    {projects.map((project) => (
                        <div
                            key={project.id}
                            className="project-card"
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="project-image-container">
                                {project.imageUrl ? (
                                    <img src={project.imageUrl} alt={project.title} />
                                ) : (
                                    <div className="project-image-placeholder">🎨</div>
                                )}
                            </div>
                            <div className="project-content">
                                <div className="project-title">{project.title}</div>
                                <div className="project-desc">{project.description}</div>
                                <div className="project-tags">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className="tag">
                      {tag}
                    </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={() => setSelectedProject(null)}
                />
            )}
        </>
    );
}