import { Router } from "express";
import profileController from "../controllers/profileController";

const router = Router();

router.put("/", profileController.editProfile);
router.get("/", profileController.getProfile);

export default router;
