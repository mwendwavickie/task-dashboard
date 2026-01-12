import React from "react";
import styles from "./Card.module.css";

interface CardProps {
children: React.ReactNode;
className?: string;
hoverable?: boolean;
variant?: "default" | "elevated" | "outlined";
}

/**
 * Reusable Card component
 * --------------------------------------------------
 * - Centralizes spacing, shadows & borders
 * - Keeps UI consistent across dashboard
 * - Supports variants & hover effects
 */
const Card: React.FC<CardProps> = ({
children,
className = "",
hoverable = false,
variant = "default",
}) => {
return (
    <div
    className={`
        ${styles.card}
        ${styles[variant]}
        ${hoverable ? styles.hoverable : ""}
        ${className}
    `}
    >
    {children}
    </div>
);
};

export default Card;
