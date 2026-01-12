import React, { useEffect, useState } from 'react';
import {
    DndContext,
    type DragEndEvent,
    PointerSensor,
    useSensor,
    useSensors,
    closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from '@dnd-kit/sortable';

import TaskColumn from './TaskColumn';
import {type Task, type TaskStatus } from '../../types/Task';
import styles from './TaskBoard.module.css';

const STORAGE_KEY = 'taskify_tasks';

const COLUMNS: { id:TaskStatus; title: string} [] = [
    {id: 'todo', title: 'To Do'},
    {id: 'in-progress', title: 'In Progress'},
    {id: 'done', title: 'Done'},
];

const TaskBoard: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    //configure drag sensors
    const sesnsors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5},
        })
    );
    // load tasks from local storage
    useEffect(() =>  {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            setTasks(JSON.parse(stored));
        }
    }, []);

    
    // Save tasks to localStorage whenever they change
    useEffect (() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }, [tasks]);

    //Drag end handler
    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const activeTask = tasks.find((t) => t.id === activeId);
        if(!activeTask) return;

        // Determine destination column
        const newStatus = COLUMNS.find((c) => c.id === overId) ? (overId as TaskStatus )
        :tasks.find((t) => t.id === overId)?.status;

        if (!newStatus) return;

        // Same column reorder
        if (activeTask.status === newStatus) {
            const columnTasks = tasks.filter(
                (t) => t.status === activeTask.status
            );

            const oldIndex = columnTasks.findIndex((t) => t.id === activeId );
            const newIndex = columnTasks.findIndex((t) => t.id === overId );

            const reordered = arrayMove(columnTasks, oldIndex, newIndex);

            setTasks((prev) => [
                ...prev.filter((t) => t.status !== activeTask.status),
                ...reordered,
            
            ]);
        }
        // Cross column move
        else {
            setTasks((prev) => prev.map((task) => task.id === activeId ? {...task, status: newStatus }: task
        )
    );
        }
    }

    const handleAddTask = (task: Task) => {
        setTasks((prev) => [...prev, task]);
    };
    
    const handleEditTask = (updated: Task) => {
        setTasks((prev) =>
        prev.map((t) => (t.id === updated.id ? updated : t))
        );
    };
    
    const handleDeleteTask = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };
    


    return (
        <DndContext 
        sensors={sesnsors}
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
        >
            <section className={styles.board}>
                {COLUMNS.map((column) => (
                    <TaskColumn
                    id={column.id}
                    title={column.title}
                    tasks={tasks.filter((t) => t.status === column.id)}
                    onAdd={handleAddTask}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                />                  
                ))}
            </section>
        </DndContext>
    );
    
}
export default TaskBoard;