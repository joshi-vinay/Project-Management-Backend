import { Projects } from "./project.schema.js";
import type { Project } from "./project.types.js";

const add = (project: Omit<Project, "id">) => Projects.create(project);


export default{
    add
}