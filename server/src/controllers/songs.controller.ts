import type { Request, Response } from "express";
import { getTopTracks } from "../services/spotify.service.js";
import { getPreviewByIsrc } from "../services/deezer.service.js";

export async function songs(req: Request, res: Response) {
  const accessToken = req.session.accessToken;
  if (!accessToken) {
    return res.status(401).json({ error: "Not logged in" });
  }
  const tracks = await getTopTracks(accessToken);

  const withPreviews = await Promise.all(
    tracks.map(async (track: any) => {
      if (!track.isrc) return null;
      const previewUrl = await getPreviewByIsrc(track.isrc);
      if (!previewUrl) return null;
      return {
        id: track.id,
        name: track.name,
        artists: track.artists,
        previewUrl,
      };
    }),
  );
  const playable = withPreviews.filter((song) => song !== null);
  res.json(playable);
}
