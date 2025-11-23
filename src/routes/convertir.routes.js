// src/routes/convertir.routes.js
import { Router } from "express";
import { getConversion } from "../controllers/convertir.controller.js";

const router = Router();

// GET /api/convertir
router.get("/convertir", getConversion);

export default router;
