import { Router } from "express";
import authRoutes from "./auth.routes.js";
import meRoutes from "./me.controller.js";
import songsRoutes from "./songs.routes.js";
const router = Router();
router.get("/health", (req, res) => {
  res.json({ ok: true });
});

router.use(authRoutes);
router.use(meRoutes);
router.use(songsRoutes);
export default router;
