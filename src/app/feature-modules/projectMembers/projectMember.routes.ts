import { Router } from "express";
import { authenticate } from "../auth/auth.middleware.js";

const router = Router();

router.post("/add", authenticate, async(req, res, next) => {
    try {
        const userId = req.body.user_id;
        const projectId = req.params.project_id;
        
    } catch (error) {
        console.log(error);
        next(error);
    }
})