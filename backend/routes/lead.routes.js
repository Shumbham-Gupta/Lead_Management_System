import { Router } from "express";
import { createLead, getLeads, updateStatus } from "../controllers/lead.controller.js";
import { auth } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", createLead);
router.get("/", auth, getLeads);
router.put("/:id", auth, updateStatus);

export default router;