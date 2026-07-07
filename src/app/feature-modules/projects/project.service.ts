import projectRepo from "./project.repo.js";
import { ProjectResponse } from "./project.response.js";
import type { Project } from "./project.types.js";

const add = async(project: Omit<Project, "id">) => {
    try {
        console.log("project-----------",project)
        await projectRepo.add(project);
        return ProjectResponse.PROJECT_CREATED_SUCCESSFULLY;
    } catch (error) {
        console.log(error);
        
        throw(error);
    }
}

export default{
    add
}