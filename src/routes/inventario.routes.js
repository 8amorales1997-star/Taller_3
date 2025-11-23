// src/routes/inventario.routes.js
import { Router } from "express";
import { getInventarioTotal } from "../controllers/inventario.controller.js";

const router = Router();

// GET /api/inventario-total
router.get("/inventario-total", getInventarioTotal);

export default router;
