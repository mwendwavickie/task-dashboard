import React from "react";
import styles from "./ProjectCard.module.css";
import {type Project } from "../../types/Project";
import TeamAvatarGroup from "./TeamAvatarGroup";


interface Props {
    project: Project;
    
}

const ProjectCard: React.FC<Props> = ({ project}) => {
    return (
        <div className={styles.card}>
            <div className={styles.header}>
                <h3> {project.title} </h3>
                <TeamAvatarGroup members={project.members} />
            </div>

            <p className={styles.description}> {project.description} </p>

            <div className={styles.footer}>
                <span>{project.members.length} </span>
                <span className={styles.taskCount}>
                    {project.tasks.length} Tasks
                </span>

            </div>
        </div>
    )

}

export default ProjectCard;