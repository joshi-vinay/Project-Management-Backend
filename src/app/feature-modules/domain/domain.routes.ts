import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";
import { body } from "../../utilities/validate.js";
import { ZDomainCreate } from "./domain.types.js";
import { ResponseHandler } from "../../utilities/response-handler.js";
import domainService from "./domain.service.js";
import { Route } from "../../routes/routes.types.js";

const router = Router();


router.post("/add", authenticate, body(ZDomainCreate), async(req, res, next) => {
    try {
        const loggedInUser = (req as any).user;
        req.body.company_id = loggedInUser.companyId;
        req.body.createdBy = loggedInUser.id;

        const result = await domainService.add(req.body);
        res.send(new ResponseHandler(result));
    } catch (error) {
        next(error);
    }
})

export default new Route("/domain", router);