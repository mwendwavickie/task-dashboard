import {type Task} from './Task';
import {type User} from "./User";

export interface Project {
    id: string;
    title: string;
    description?: string;
    members: User[];
    tasks: Task[];
    createdAt: string;
}