// src/routes/entregas.routes.js
import { Router } from "express";
import { getEntregas2020 } from "../controllers/entregas.controller.js";

const router = Router();

// GET /api/entregas-2020
router.get("/entregas-2020", getEntregas2020);

export default router;
