import { Router } from "express";
import authRoutes from "./auth.routes.js";
import meRoutes from "./me.controller.js";
const router = Router();
router.get("/health", (req, res) => {
  res.json({ ok: true });
});

router.use(authRoutes);
router.use(meRoutes);
export default router;
