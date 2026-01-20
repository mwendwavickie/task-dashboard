import React, { useState, useEffect } from 'react';
import { type Task, type TaskStatus, type TaskPriority } from "../../types/Task";
import { FiX, FiSave, FiTrash2 } from "react-icons/fi";
import styles from "./TaskEditor.module.css";

interface Props {
    open: boolean;
    initialTask?: Task | null;
    status: TaskStatus;
    onSave: (task: Task) => void;
    onDelete?: (id: string) => void;
    onClose: () => void;
}

const TaskEditor: React.FC<Props> = ({
    open,
    initialTask,
    status,
    onSave,
    onDelete,
    onClose,
}) => {
    const isEditing = Boolean(initialTask);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState<TaskPriority>('medium');
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title);
            setDescription(initialTask.description || "");
            setPriority(initialTask.priority);
            setDueDate(initialTask.dueDate || "");
        } else {
            reset();
        }
    }, [initialTask, open]);

    const reset = () => {
        setTitle("");
        setDescription("");
        setPriority("medium");
        setDueDate("");
    };

    if (!open) return null;

    const handleSubmit = () => {
        if (!title.trim()) return;

        const task: Task = {
            id: initialTask?.id ?? crypto.randomUUID(),
            title,
            description,
            priority,
            dueDate,
            status: initialTask?.status ?? status,
            createdAt: initialTask?.createdAt ?? Date.now(),
        };

        onSave(task);
        onClose();
        reset();
    };
    return (
        <div className={styles.backdrop}>
            <div className={styles.modal} role="dialog">
                <header className={styles.header}>
                    <h3>{isEditing ? "Edit Task" : "New Task"} </h3>
                    <button onClick={onClose}>
                        <FiX />
                    </button>
                </header>
            <div className={styles.body}>
                <label>
                    Title
                
                    <input
                    className={styles.input}
                    placeholder="Task title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    autoFocus
                    />
                </label>

                <label>
                    Description 
                    <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder='Optional details'
                    />

                </label>

                <div className={styles.row}>
                    <label>
                        Priority
                    <select
                        className={styles.select}
                        value={priority}
                        onChange={(e) => setPriority(e.target.value as TaskPriority)}
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                        </label>

                        <label> 
                            Due date
                            <input 
                            type='date'
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            />
                        </label>
                </div>

                <footer className={styles.footer}>
                    {isEditing && onDelete && (
                        <button
                        className={styles.danger}
                        onClick={() => {
                            onDelete(initialTask!.id);
                            onClose();
                        }}
                        >
                        <FiTrash2 /> Delete
                        </button>
                    )}

                    <button className={styles.primary} onClick={handleSubmit}>
                        <FiSave />
                        {isEditing ? "Save changes" : "Create task"}
                    </button>
                </footer>

                </div>
            </div>
        </div>
    )
};
export default TaskEditor;