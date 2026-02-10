'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    getAllProjects,
    addProject,
    updateProject,
    deleteProject,
    exportToJSON,
    migrateFromLocalStorage,
    Project
} from '@/lib/projectService';

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [projects, setProjects] = useState<Project[]>([]);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [newProject, setNewProject] = useState({
        title: '',
        description: '',
        tags: [] as string[],
        details: '',
        link: '',
        technologies: [] as string[],
        date: '',
    });
    const [tagInput, setTagInput] = useState('');
    const [techInput, setTechInput] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [editImageFile, setEditImageFile] = useState<File | null>(null);
    const [editImagePreview, setEditImagePreview] = useState<string>('');
    const router = useRouter();

    const ADMIN_PASSWORD = 'admin123';

    useEffect(() => {
        document.body.classList.add('admin-page');

        const auth = sessionStorage.getItem('admin-auth');
        if (auth === 'true') {
            setIsAuthenticated(true);
            loadProjects();
        }

        return () => {
            document.body.classList.remove('admin-page');
        };
    }, []);

    const loadProjects = async () => {
        try {
            setIsLoading(true);
            const fetchedProjects = await getAllProjects();
            setProjects(fetchedProjects);
        } catch (error) {
            console.error('Erreur chargement:', error);
            alert('Erreur lors du chargement des projets');
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === ADMIN_PASSWORD) {
            setIsAuthenticated(true);
            sessionStorage.setItem('admin-auth', 'true');
            loadProjects();
        } else {
            alert('Mot de passe incorrect !');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        sessionStorage.removeItem('admin-auth');
        setPassword('');
    };

    const handleAddProject = async () => {
        if (!newProject.title || !newProject.description) {
            alert('Titre et description requis !');
            return;
        }

        try {
            setIsLoading(true);
            await addProject(newProject, imageFile || undefined);

            // Reset form
            setNewProject({
                title: '',
                description: '',
                tags: [],
                details: '',
                link: '',
                technologies: [],
                date: '',
            });
            setTagInput('');
            setTechInput('');
            setImageFile(null);
            setImagePreview('');

            await loadProjects();
            alert('✅ Projet ajouté avec succès !');
        } catch (error) {
            console.error('Erreur ajout:', error);
            alert('❌ Erreur lors de l\'ajout: ' + (error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteProject = async (project: Project) => {
        if (!confirm(`Supprimer "${project.title}" ?`)) return;

        try {
            setIsLoading(true);
            await deleteProject(project.id, project.imageUrl);
            await loadProjects();
            alert('🗑️ Projet supprimé !');
        } catch (error) {
            console.error('Erreur suppression:', error);
            alert('❌ Erreur lors de la suppression');
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditProject = (project: Project) => {
        setEditingProject(project);
        setTagInput(project.tags.join(', '));
        setTechInput(project.technologies?.join(', ') || '');
        setEditImagePreview(project.imageUrl || '');
    };

    const handleUpdateProject = async () => {
        if (!editingProject) return;

        try {
            setIsLoading(true);
            const { id, createdAt, ...updates } = editingProject;

            await updateProject(id, updates, editImageFile || undefined);

            setEditingProject(null);
            setTagInput('');
            setTechInput('');
            setEditImageFile(null);
            setEditImagePreview('');

            await loadProjects();
            alert('✅ Projet mis à jour !');
        } catch (error) {
            console.error('Erreur mise à jour:', error);
            alert('❌ Erreur lors de la mise à jour');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddTag = (isEditing: boolean = false) => {
        if (!tagInput.trim()) return;

        const tags = tagInput.split(',').map((t) => t.trim()).filter((t) => t);

        if (isEditing && editingProject) {
            setEditingProject({ ...editingProject, tags });
        } else {
            setNewProject({ ...newProject, tags });
        }
    };

    const handleAddTech = (isEditing: boolean = false) => {
        if (!techInput.trim()) return;

        const techs = techInput.split(',').map((t) => t.trim()).filter((t) => t);

        if (isEditing && editingProject) {
            setEditingProject({ ...editingProject, technologies: techs });
        } else {
            setNewProject({ ...newProject, technologies: techs });
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEditing: boolean = false) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Seulement des images !');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert('Image trop grande ! Max 5MB');
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            const preview = event.target?.result as string;
            if (isEditing) {
                setEditImageFile(file);
                setEditImagePreview(preview);
            } else {
                setImageFile(file);
                setImagePreview(preview);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleRemoveImage = (isEditing: boolean = false) => {
        if (isEditing) {
            setEditImageFile(null);
            setEditImagePreview('');
            if (editingProject) {
                setEditingProject({ ...editingProject, imageUrl: '' });
            }
        } else {
            setImageFile(null);
            setImagePreview('');
        }
    };

    const handleExport = async () => {
        try {
            await exportToJSON();
            alert('📥 Export réussi !');
        } catch (error) {
            console.error('Erreur export:', error);
            alert('❌ Erreur lors de l\'export');
        }
    };

    const handleMigrate = async () => {
        const localData = localStorage.getItem('portfolio-projects');
        if (!localData) {
            alert('Aucune donnée dans localStorage à migrer');
            return;
        }

        if (!confirm('Migrer les projets de localStorage vers Firebase ?\n\nCela va importer tous vos projets actuels.')) {
            return;
        }

        try {
            setIsLoading(true);
            const count = await migrateFromLocalStorage();
            await loadProjects();
            alert(`🎉 Migration réussie ! ${count} projet(s) importé(s)`);
        } catch (error) {
            console.error('Erreur migration:', error);
            alert('❌ Erreur lors de la migration: ' + (error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    // LOGIN
    if (!isAuthenticated) {
        return (
            <div className="admin-container">
                <div className="admin-login">
                    <h1>🔒 Admin - Connexion</h1>
                    <form onSubmit={handleLogin}>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Mot de passe"
                            className="admin-input"
                        />
                        <button type="submit" className="admin-btn">
                            Se connecter
                        </button>
                    </form>
                    <button
                        onClick={() => router.push('/')}
                        className="admin-btn-secondary"
                    >
                        Retour au site
                    </button>
                </div>
            </div>
        );
    }

    // ADMIN INTERFACE
    return (
        <div className="admin-container">
            {isLoading && (
                <div style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'white',
                    padding: '2rem',
                    borderRadius: '15px',
                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                    zIndex: 10000,
                    fontSize: '1.5rem',
                    border: '3px solid var(--coffee)'
                }}>
                    ⏳ Chargement...
                </div>
            )}

            <div className="admin-header">
                <h1>⚙️ Admin Firebase 🔥</h1>
                <div className="admin-actions">
                    <button onClick={handleMigrate} className="admin-btn-small">
                        🔄 Migrer localStorage
                    </button>
                    <button onClick={handleExport} className="admin-btn-small">
                        📥 Export JSON
                    </button>
                    <button onClick={() => router.push('/')} className="admin-btn-small">
                        🏠 Retour au site
                    </button>
                    <button onClick={handleLogout} className="admin-btn-small logout">
                        🚪 Déconnexion
                    </button>
                </div>
            </div>

            {/* FORMULAIRE AJOUT */}
            <div className="admin-card">
                <h2>➕ Ajouter un Projet</h2>
                <div className="admin-form">
                    <input
                        type="text"
                        placeholder="Titre du projet (ex: 🌸 Projet Flora)"
                        value={newProject.title}
                        onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                        className="admin-input"
                    />

                    <textarea
                        placeholder="Description courte..."
                        value={newProject.description}
                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                        className="admin-textarea"
                        rows={3}
                    />

                    <input
                        type="text"
                        placeholder="Tags (séparés par virgule: React, Design, Mobile)"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onBlur={() => handleAddTag(false)}
                        className="admin-input"
                    />
                    <div className="tag-preview">
                        {newProject.tags.map((tag, i) => (
                            <span key={i} className="tag-preview-item">{tag}</span>
                        ))}
                    </div>

                    <textarea
                        placeholder="Détails complets (optionnel)..."
                        value={newProject.details}
                        onChange={(e) => setNewProject({ ...newProject, details: e.target.value })}
                        className="admin-textarea"
                        rows={5}
                    />

                    <input
                        type="text"
                        placeholder="Lien du projet (URL optionnelle)"
                        value={newProject.link}
                        onChange={(e) => setNewProject({ ...newProject, link: e.target.value })}
                        className="admin-input"
                    />

                    <input
                        type="text"
                        placeholder="Technologies (TypeScript, Next.js, Firebase)"
                        value={techInput}
                        onChange={(e) => setTechInput(e.target.value)}
                        onBlur={() => handleAddTech(false)}
                        className="admin-input"
                    />
                    <div className="tag-preview">
                        {newProject.technologies?.map((tech, i) => (
                            <span key={i} className="tag-preview-item">{tech}</span>
                        ))}
                    </div>

                    <input
                        type="text"
                        placeholder="Date (ex: 2024, Janvier 2024)"
                        value={newProject.date}
                        onChange={(e) => setNewProject({ ...newProject, date: e.target.value })}
                        className="admin-input"
                    />

                    {/* IMAGE */}
                    <div className="admin-image-upload">
                        <label className="admin-image-label">📸 Image du projet</label>
                        {imagePreview ? (
                            <div className="admin-image-preview">
                                <img src={imagePreview} alt="Preview" />
                                <button
                                    type="button"
                                    onClick={() => handleRemoveImage(false)}
                                    className="admin-btn-small danger"
                                >
                                    🗑️ Retirer l'image
                                </button>
                            </div>
                        ) : (
                            <label className="admin-image-upload-btn">
                                📤 Choisir une image (max 5MB)
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, false)}
                                    style={{ display: 'none' }}
                                />
                            </label>
                        )}
                    </div>

                    <button onClick={handleAddProject} className="admin-btn" disabled={isLoading}>
                        {isLoading ? '⏳ Ajout en cours...' : 'Ajouter le projet'}
                    </button>
                </div>
            </div>

            {/* LISTE PROJETS */}
            <div className="admin-card">
                <h2>📋 Projets Firebase ({projects.length})</h2>

                {projects.length === 0 ? (
                    <p className="admin-empty">Aucun projet dans Firebase. Ajoutez-en un ci-dessus !</p>
                ) : (
                    <div className="admin-projects-list">
                        {projects.map((project) => (
                            <div key={project.id} className="admin-project-item">
                                {editingProject?.id === project.id ? (
                                    // MODE ÉDITION
                                    <div className="admin-form" style={{ width: '100%' }}>
                                        <input
                                            type="text"
                                            value={editingProject.title}
                                            onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                                            className="admin-input"
                                        />

                                        <textarea
                                            value={editingProject.description}
                                            onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                                            className="admin-textarea"
                                            rows={3}
                                        />

                                        <input
                                            type="text"
                                            placeholder="Tags"
                                            value={tagInput}
                                            onChange={(e) => setTagInput(e.target.value)}
                                            onBlur={() => handleAddTag(true)}
                                            className="admin-input"
                                        />
                                        <div className="tag-preview">
                                            {editingProject.tags.map((tag, i) => (
                                                <span key={i} className="tag-preview-item">{tag}</span>
                                            ))}
                                        </div>

                                        <textarea
                                            placeholder="Détails"
                                            value={editingProject.details || ''}
                                            onChange={(e) => setEditingProject({ ...editingProject, details: e.target.value })}
                                            className="admin-textarea"
                                            rows={5}
                                        />

                                        <input
                                            type="text"
                                            placeholder="Lien"
                                            value={editingProject.link || ''}
                                            onChange={(e) => setEditingProject({ ...editingProject, link: e.target.value })}
                                            className="admin-input"
                                        />

                                        <input
                                            type="text"
                                            placeholder="Technologies"
                                            value={techInput}
                                            onChange={(e) => setTechInput(e.target.value)}
                                            onBlur={() => handleAddTech(true)}
                                            className="admin-input"
                                        />
                                        <div className="tag-preview">
                                            {editingProject.technologies?.map((tech, i) => (
                                                <span key={i} className="tag-preview-item">{tech}</span>
                                            ))}
                                        </div>

                                        <input
                                            type="text"
                                            placeholder="Date"
                                            value={editingProject.date || ''}
                                            onChange={(e) => setEditingProject({ ...editingProject, date: e.target.value })}
                                            className="admin-input"
                                        />

                                        {/* IMAGE EDIT */}
                                        <div className="admin-image-upload">
                                            <label className="admin-image-label">📸 Image</label>
                                            {editImagePreview ? (
                                                <div className="admin-image-preview">
                                                    <img src={editImagePreview} alt="Preview" />
                                                    <button
                                                        type="button"
                                                        onClick={() => handleRemoveImage(true)}
                                                        className="admin-btn-small danger"
                                                    >
                                                        🗑️ Retirer
                                                    </button>
                                                </div>
                                            ) : (
                                                <label className="admin-image-upload-btn">
                                                    📤 Choisir une image
                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        onChange={(e) => handleImageUpload(e, true)}
                                                        style={{ display: 'none' }}
                                                    />
                                                </label>
                                            )}
                                        </div>

                                        <div className="admin-project-buttons">
                                            <button onClick={handleUpdateProject} className="admin-btn-small success" disabled={isLoading}>
                                                ✅ Sauvegarder
                                            </button>
                                            <button
                                                onClick={() => {
                                                    setEditingProject(null);
                                                    setTagInput('');
                                                    setTechInput('');
                                                    setEditImageFile(null);
                                                    setEditImagePreview('');
                                                }}
                                                className="admin-btn-small"
                                            >
                                                ❌ Annuler
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    // MODE AFFICHAGE
                                    <>
                                        {project.imageUrl && (
                                            <div className="admin-project-image">
                                                <img src={project.imageUrl} alt={project.title} />
                                            </div>
                                        )}
                                        <div className="admin-project-info">
                                            <h3>{project.title}</h3>
                                            <p>{project.description}</p>
                                            <div className="tag-preview">
                                                {project.tags.map((tag, i) => (
                                                    <span key={i} className="tag-preview-item">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="admin-project-buttons">
                                            <button
                                                onClick={() => handleEditProject(project)}
                                                className="admin-btn-small"
                                            >
                                                ✏️ Modifier
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProject(project)}
                                                className="admin-btn-small danger"
                                                disabled={isLoading}
                                            >
                                                🗑️ Supprimer
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}