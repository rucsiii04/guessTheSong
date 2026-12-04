import type { Request, Response } from "express";
import { getCurrentUser } from "../services/spotify.service.js";

export async function me(req: Request, res: Response) {
  const accessToken = req.session.accessToken;

  if (!accessToken) {
    return res.status(401).json({ error: "Not logged in" });
  }

  const user = await getCurrentUser(accessToken);

  res.json({
    id: user.id,
    displayName: user.display_name,
  });
}
