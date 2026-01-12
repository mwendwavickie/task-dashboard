import React from "react";
import { useDroppable } from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { FiInbox } from "react-icons/fi";
import TaskCard, { type Task } from "./TaskCard";
import styles from "./TaskColumn.module.css";

export interface TaskColumnProps {
    id: string;
    title: string;
    tasks: Task[];
}

const TaskColumn: React.FC<TaskColumnProps> = ({ id, title, tasks,}) => {
    const { setNodeRef, isOver } = useDroppable({
        id,
    });

    return (
        <section
            ref={setNodeRef}
            className={`${styles.column} ${isOver ? styles.isOver : ""}`}
            aria-labelledby={`column-${id}`}
            >
                <header className={styles.header}>
                    <h3 id={`column-${id}`} className={styles.title}>
                        {title}
                    </h3>
                    <span className={styles.count}>{tasks.length}</span>
                </header>

                <SortableContext 
                    items={tasks.map((task) => task.id)}
                    strategy={verticalListSortingStrategy}
                    >
                        <div className={styles.taskList}>
                            {tasks.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <FiInbox />
                                    <p> No tasks here yet.</p>
                                    </div>
                            ) : (
                                tasks.map((task) => (
                                    <TaskCard key={task.id} task={task} />
                                ))
                            )}
                        </div>
                    </SortableContext>
            </section>
    )
}
export default TaskColumn;