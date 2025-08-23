import { Router } from "express";
import travellerController from "../controllers/travellerController";

const router = Router();

router.post("/", travellerController.addTraveller);
router.get("/", travellerController.getTraveller);

export default router;
