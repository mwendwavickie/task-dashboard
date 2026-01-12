import React, { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
    SortableContext,
    verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { FiInbox, FiPlus } from "react-icons/fi";
import TaskCard  from "./TaskCard";
import TaskEditor from "./TaskEditor";
import {type Task, type TaskStatus } from "../../types/Task";
import styles from "./TaskColumn.module.css";

export interface TaskColumnProps {
    id: TaskStatus;
    title: string;
    tasks: Task[];
    onAddTask: (status: TaskStatus) => void;
    onEditTask: (task: Task) => void;
    onDeleteTask: (taskId: string) => void;
}



const TaskColumn: React.FC<TaskColumnProps> = ({ id, title, tasks, onAddTask, onEditTask, onDeleteTask,}) => {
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
                

                <button
                    className={styles.addTaskButton}
                    onClick={() => onAddTask(id)}
                    aria-label={`Add task to ${title}`}
                    >
                        <FiPlus />
                    </button>
                </header>

                {/* Task List */}
                <SortableContext 
                    items={tasks.map((task) => task.id)}
                    strategy={verticalListSortingStrategy}
                    >
                        <div className={styles.taskList}>
                            {tasks.length === 0 ? (
                                <div className={styles.emptyState}>
                                    <FiInbox />
                                    <p> No tasks here yet.</p>
                                    <button 
                                        className={styles.emptyAction}
                                        onClick={() => onAddTask(id)}
                                        >
                                            Add your first task
                                        </button>
                                    </div>
                            ) : (
                                tasks.map((task) => (
                                    <TaskCard 
                                        key={task.id} 
                                        task={task}
                                        onEdit={() => onEditTask(task)}
                                        onDelete={() => onDeleteTask(task.id)} 
                                    />
                                ))
                            )}
                        </div>
                    </SortableContext>
            </section>
    )
}
export default TaskColumn;