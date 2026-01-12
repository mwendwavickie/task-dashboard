import React, { useState } from 'react';
import { type Task, type TaskStatus, type TaskPriority } from "../../types/Task";
import styles from "./TaskEditor.module.css";

interface Props {
    initialTask?: Partial<Task>;
    status: TaskStatus;
    onSave: (task: Task) => void;
    onCancel: () => void;
}

const TaskEditor: React.FC<Props> = ({
    initialTask = {},
    status,
    onSave,
    onCancel,
}) => {
    const [title, setTitle] = useState(initialTask.title ?? "");
    const [priority, setPriority] = useState<TaskPriority>(
        initialTask.priority ?? 'medium'
    );

    const handleSubmit = () => {
        if (!title.trim()) return;

        onSave({
            id: initialTask.id ?? crypto.randomUUID(),
            title,
            status,
            priority, 
        });
    };
    return (
        <div className={styles.editor}>
            <input
            className={styles.input}
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            />

            <select
                className={styles.select}
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <div className={styles.actions}>
                    <button onClick={handleSubmit} className={styles.save}>
                        Save
                    </button>
                    <button onClick={onCancel} className={styles.cancel}>
                        Cancel
                    </button>

                </div>
        </div>
    )
};
export default TaskEditor;