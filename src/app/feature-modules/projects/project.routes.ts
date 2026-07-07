import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import { body } from "../../utilities/validate.js";
import { ZProjectCreate } from "./project.types.js";
import projectService from "./project.service.js";
import { Route } from "../../routes/routes.types.js";

const router = Router();

router.post("/add", authenticate, body(ZProjectCreate), async(req, res, next) => {
    try {
        const loggedInUser = (req as any).user;
        req.body.company_id = loggedInUser.companyId;
        req.body.createdBy = loggedInUser.id;
     
        const result = await projectService.add(req.body);

        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
})

router.get




export default new Route("/project", router);