import React, { useState, useEffect } from 'react';
import ProjectList from "../components/projects/ProjectList";
import ProjectEditor from "../components/projects/ProjectEditor";
import { type Project } from "../types/Project";
import styles from "./ProjectsPage.module.css";

const STORAGE_KEY ="taskify_projects";

const ProjectsPage: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isEditorOpen, setIsEditorOpen] = useState(false);

    useEffect (() => {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) setProjects(JSON.parse(stored));
    },[]);

    useEffect (()=> {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    },[projects]);

    const handleSaveProject = (project: Project) => {
        setProjects((prev) => [...prev, project]);
        setIsEditorOpen(false);
    };
    
    return (
        <section className={styles.projectsPage}>
            <header className={styles.header}>
                <div>
                    <h1 className={styles.title}>Projects </h1>
                    <p className={styles.subtitle}> Manage teams and tasks</p>
                </div>

                <button
                className={styles.primaryButton}
                onClick={() => setIsEditorOpen(true)}
                >
                    New Project
                </button>
            </header>

            <ProjectList projects={projects} />

            {isEditorOpen && (
                <ProjectEditor
                onClose={() => setIsEditorOpen(false)}
                onSave={handleSaveProject}
                />
            )}
        </section>
    )
};
export default ProjectsPage;