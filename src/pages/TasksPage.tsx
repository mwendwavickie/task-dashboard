import React  from 'react';
import TaskBoard from "../components/tasks/TaskBoard";
import styles from './TasksPage.module.css';


const TasksPage: React.FC = () => {
    return (
        <section className={styles.tasksPage}>
            <header className={styles.pageHeader}>
                <div>
                    <h1 className={styles.title}>Tasks</h1>
                </div>

                <div className={styles.actions}>
                    <button className={styles.primaryButton}>
                        Add New Task
                    </button>
                </div>
            </header>

            <div className={styles.boardWrapper}>
                <TaskBoard />
            </div>
        </section>
    )
}
export default TasksPage;