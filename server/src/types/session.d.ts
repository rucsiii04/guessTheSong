import 'express-session';

declare module 'express-session' {
  interface SessionData {
    state?: string;
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: number;
  }
}