import React, { useState, useEffect, useRef } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {FiCalendar, FiFlag, FiMove, FiTrash2, FiMoreVertical, FiEdit2,} from 'react-icons/fi';
import { type Task } from '../../types/Task';
import styles from './TaskCard.module.css';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Props {
    task: Task;
    onEdit: () => void;
    onDelete: () => void;
}

const TaskCard: React.FC<Props> = ({ task, onEdit, onDelete }) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: task.id });

    const [openMenu, setOpenMenu] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);

    useEffect (() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setOpenMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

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
                {/* Drag Handle */}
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

                        <button
                            className={styles.menuButton}
                            onClick={() => setOpenMenu((prev) => !prev)}
                            aria-label="Task options"
                            >
                                <FiMoreVertical />
                            </button>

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

                        {openMenu && (
                            <div ref={menuRef} className={styles.menu}>
                                <button
                                    className={styles.menuItem}
                                    onClick={() => {
                                        onEdit();
                                        setOpenMenu(false);
                                    }}
                                    >
                                        <FiEdit2 />
                                        Edit
                                    </button>

                                    <button
                                        className={`${styles.menuItem} ${styles.danger}`}
                                        onClick={() => {
                                            onDelete();
                                            setOpenMenu(false);
                                        }}
                                        >
                                            <FiTrash2 />
                                            Delete
                                        </button>
                                        </div>
                        )}

                    </div>
                    </div>
            </article>
    )
}
export default TaskCard;