import React from "react";
import styles from "./ProjectList.module.css";
import { type Project } from "../../types/Project";
import ProjectCard from "./ProjectCard";

interface Props {
    projects: Project[];
}

const ProjectList: React.FC<Props> = ({ projects }) => {
    if (projects.length === 0 ) {
        return <p className={styles.empty}>No projects yet</p>;
    }


    return (
        <div className={styles.grid}>
            {projects.map((project) => (
                <ProjectCard 
                    key={project.id}
                    project={project}
                    />
            ))}
        </div>
    );
};
export default ProjectList;