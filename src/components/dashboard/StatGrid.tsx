import React from "react";
import StatsCard from "./StatCard";
import {type Task } from "../../types/Task";
import { type Project } from "../../types/Project";
import {
FiCheckCircle,
FiClipboard,
FiFolder,
FiUsers,
} from "react-icons/fi";
import styles from "./StatGrid.module.css";


interface Props {
    tasks: Task[];
    projects: Project[];
}

const StatsGrid: React.FC<Props> = ({ tasks, projects }) => {
const completed = tasks.filter(t => t.status === "done").length;

return (
    <div className={styles.grid}>
        <StatsCard title="Total Tasks" value={tasks.length} icon={<FiClipboard />} />
        <StatsCard title="Completed" value={completed} icon={<FiCheckCircle />} />
        <StatsCard title="Projects" value={projects.length} icon={<FiFolder />} />
        <StatsCard title="Team Members" value={6} icon={<FiUsers />} />
    </div>
);
};

export default StatsGrid;
