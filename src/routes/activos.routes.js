// src/routes/activos.routes.js
import { Router } from "express";
import { getActivos } from "../controllers/activos.controller.js";

const router = Router();

// GET /api/activos
router.get("/activos", getActivos);

export default router;
