import React, { useState } from "react";
import { type Project } from "../../types/Project";
import styles from "./ProjectEditor.module.css";

interface Props {
    onSave: (project: Project) => void;
    onClose: () => void;
}

const ProjectEditor: React.FC<Props> = ({ onSave, onClose }) => {
    const [title, setTTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = () => {
        if (!title.trim()) return;

        onSave({
            id: crypto.randomUUID(),
            title,
            description,
            members: [],
            tasks: [],
            createdAt: new Date().toISOString(),
        });
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <h2> Create Projects </h2>

                <input 
                placeholder="Project title"
                value={title}
                onChange={(e) => setTTitle(e.target.value)}
                />

                <textarea 
                placeholder="Description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                />

                <div className={styles.actions}>
                    <button onClick={onClose}> Cancel</button>
                    <button className={styles.primary} onClick={handleSubmit}>
                        Create
                    </button>
                </div>
            </div>
        </div>
    )
};
export default ProjectEditor;