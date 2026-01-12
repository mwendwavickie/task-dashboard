import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {FiCalendar, FiFlag, FiMove, FiTrash2} from 'react-icons/fi';
import styles from './TaskCard.module.css';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
    id: string;
    title: string;
    description?: string;
    dueDate?: string;
    priority: TaskPriority;
}

const TaskCard: React.FC<{task: Task}> = ({ task }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <article
            ref={setNodeRef}
            style={style}
            className={`${styles.card} ${isDragging ? styles.dragging : ""}`}
            aria-label={`Task: ${task.title}`}
            >
                <button
                    className={styles.dragHandle}
                    {...listeners}
                    {...attributes}
                    aria-label="Drag task"
                    >
                        <FiMove />
                    </button>

                    <div className ={ styles.content}>
                        <h4 className={styles.title}>{task.title}</h4>

                        {task.description && (
                        <p className={styles.description}>{task.description}</p>
                    )}

                    <div className={styles.meta}>
                        {task.dueDate && (
                            <span className={styles.metaItem}>
                                <FiCalendar className={styles.icon} />
                                {task.dueDate}
                            </span>
                        )}

                        <span className={`${styles.priority} ${styles[task.priority]}`}>
                            <FiFlag className={styles.icon} />
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                        </span>

                        <button className={styles.deleteButton} aria-label="Delete task">
                            <FiTrash2 />
                        </button>

                    </div>
                    </div>
            </article>
    )
}
export default TaskCard;