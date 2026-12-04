import type { Request, Response } from "express";
import crypto from "node:crypto";
import { exchangeCodeForTokens } from "../services/spotify.service.js";

export function login(req: Request, res: Response) {
  const state = crypto.randomBytes(16).toString("hex");
  req.session.state = state;

  const params = new URLSearchParams({
    response_type: "code",
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    scope: "user-top-read",
    redirect_uri: process.env.SPOTIFY_REDIRECT_URI!,
    show_dialog: "true",
    state,
  });
  res.redirect("https://accounts.spotify.com/authorize?" + params.toString());
}

export async function callback(req: Request, res: Response) {
  const { code, state, error } = req.query;

  if (
    error != null ||
    state !== req.session.state ||
    typeof code !== "string"
  ) {
    return res.redirect("/?error=login_failed");
  }

  try {
    const tokens = await exchangeCodeForTokens(code);
    req.session.accessToken = tokens.access_token;
    req.session.refreshToken = tokens.refresh_token;
    req.session.expiresAt = Date.now() + tokens.expires_in * 1000;
    delete req.session.state;

    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.redirect("/?error=login_failed");
  }
}
export function logout(req: Request, res: Response) {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.redirect("/");
  });
}
