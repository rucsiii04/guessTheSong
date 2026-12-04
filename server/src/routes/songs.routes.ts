import { Router } from "express";
import { songs } from "../controllers/songs.controller.js";
const router=Router();
router.get("/songs",songs);
export default router;