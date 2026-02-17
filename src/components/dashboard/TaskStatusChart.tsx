import React from "react";
import { type Task } from "../../types/Task";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import styles from "./TaskStatusChart.module.css";

const COLORS = ["#3b82f6", "#f59e0b", "#10b981"];

const TaskStatusChart: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
  const data = [
    { name: "To Do", value: tasks.filter(t => t.status === "todo").length },
    { name: "In Progress", value: tasks.filter(t => t.status === "in-progress").length },
    { name: "Done", value: tasks.filter(t => t.status === "done").length },
  ];

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>Task Status</h3>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={60} outerRadius={90}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TaskStatusChart;
