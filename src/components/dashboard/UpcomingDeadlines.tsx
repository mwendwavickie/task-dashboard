import React from "react";
import { type Task } from "../../types/Task";
import styles from "./UpcomingDeadlines.module.css";

const UpcomingDeadlines: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
  const upcoming = tasks
    .filter(t => t.dueDate)
    .slice(0, 5);

  return (
    <div className={styles.card}>
      <h3>Upcoming Deadlines</h3>
      {upcoming.length === 0 ? (
        <p>No upcoming deadlines</p>
      ) : (
        upcoming.map(task => (
          <div key={task.id} className={styles.item}>
            <span>{task.title}</span>
            <span>{task.dueDate}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default UpcomingDeadlines;
