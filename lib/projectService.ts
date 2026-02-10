// lib/projectService.ts
import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    query,
    orderBy,
    serverTimestamp,
    Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

export interface Project {
    id: string;
    title: string;
    description: string;
    details?: string;
    tags: string[];
    technologies?: string[];
    imageUrl?: string;
    link?: string;
    date?: string;
    createdAt?: Timestamp;
}

const projectsCollection = collection(db, 'projects');

// Cloudinary config
const CLOUDINARY_CLOUD_NAME = 'dnkvcd1pc';
const CLOUDINARY_UPLOAD_PRESET = 'portfolio_unsigned'; // On va créer ça après

/**
 * Récupérer tous les projets
 */
export async function getAllProjects(): Promise<Project[]> {
    try {
        const q = query(projectsCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);

        const projects: Project[] = [];
        querySnapshot.forEach((doc) => {
            projects.push({
                id: doc.id,
                ...doc.data()
            } as Project);
        });

        return projects;
    } catch (error) {
        console.error('Erreur récupération projets:', error);
        return [];
    }
}

/**
 * Ajouter un projet
 */
export async function addProject(
    project: Omit<Project, 'id' | 'createdAt'>,
    imageFile?: File
): Promise<string> {
    try {
        let imageUrl = project.imageUrl;

        if (imageFile) {
            imageUrl = await uploadToCloudinary(imageFile);
        }

        const docRef = await addDoc(projectsCollection, {
            ...project,
            imageUrl,
            createdAt: serverTimestamp()
        });

        return docRef.id;
    } catch (error) {
        console.error('Erreur ajout projet:', error);
        throw error;
    }
}

/**
 * Mettre à jour un projet
 */
export async function updateProject(
    projectId: string,
    updates: Partial<Project>,
    newImageFile?: File
): Promise<void> {
    try {
        let imageUrl = updates.imageUrl;

        if (newImageFile) {
            // Upload nouvelle image
            imageUrl = await uploadToCloudinary(newImageFile);
            // Note: On ne supprime pas l'ancienne image Cloudinary
            // car ça nécessite l'API Secret côté serveur
        }

        const projectRef = doc(db, 'projects', projectId);
        await updateDoc(projectRef, {
            ...updates,
            imageUrl
        });
    } catch (error) {
        console.error('Erreur mise à jour:', error);
        throw error;
    }
}

/**
 * Supprimer un projet
 */
export async function deleteProject(projectId: string, imageUrl?: string): Promise<void> {
    try {
        // Note: On ne supprime pas l'image Cloudinary
        // car ça nécessite l'API Secret côté serveur

        const projectRef = doc(db, 'projects', projectId);
        await deleteDoc(projectRef);
    } catch (error) {
        console.error('Erreur suppression:', error);
        throw error;
    }
}

/**
 * Upload image vers Cloudinary
 */
async function uploadToCloudinary(file: File): Promise<string> {
    try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
        formData.append('cloud_name', CLOUDINARY_CLOUD_NAME);

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
            {
                method: 'POST',
                body: formData
            }
        );

        if (!response.ok) {
            throw new Error('Échec upload Cloudinary');
        }

        const data = await response.json();
        return data.secure_url;
    } catch (error) {
        console.error('Erreur upload Cloudinary:', error);
        throw new Error('Impossible d\'uploader l\'image sur Cloudinary');
    }
}

/**
 * Exporter en JSON (backup)
 */
export async function exportToJSON(): Promise<void> {
    try {
        const projects = await getAllProjects();

        const dataStr = JSON.stringify(projects, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `portfolio-backup-${Date.now()}.json`;
        link.click();

        URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Erreur export:', error);
        throw error;
    }
}

/**
 * Migrer depuis localStorage
 */
export async function migrateFromLocalStorage(): Promise<number> {
    try {
        const localData = localStorage.getItem('portfolio-projects');
        if (!localData) return 0;

        const localProjects = JSON.parse(localData);
        let count = 0;

        for (const project of localProjects) {
            let imageFile: File | undefined;

            // Convertir base64 en File si nécessaire
            if (project.image && project.image.startsWith('data:image')) {
                const response = await fetch(project.image);
                const blob = await response.blob();
                imageFile = new File([blob], `${project.id}.jpg`, { type: blob.type });
            }

            await addProject({
                title: project.title,
                description: project.description,
                details: project.details,
                tags: project.tags || [],
                technologies: project.technologies || [],
                link: project.link,
                date: project.date
            }, imageFile);

            count++;
        }

        return count;
    } catch (error) {
        console.error('Erreur migration:', error);
        throw error;
    }
}