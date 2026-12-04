export async function exchangeCodeForTokens(code: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID!;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET!;

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code: code,
      redirect_uri: process.env.SPOTIFY_REDIRECT_URI!,
    }),
  });
  if (!response.ok) {
    const body = await response.text();
    throw new Error(
      `Spotify token exchange failed (${response.status}): ${body}`,
    );
  }
  return response.json();
}

export async function getCurrentUser(accessToken: string) {
  const response = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Spotify /me failed (${response.status}):${body}`);
  }
  return response.json();
}
export async function getTopTracks(accessToken: string) {
  const params = new URLSearchParams({
    time_range: "medium_term",
    limit: "50",
  });
  const response = await fetch(
    `https://api.spotify.com/v1/me/top/tracks?${params}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
  );
  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Spotify top tracks failed (${response.status}): ${body}`);
  }
  const data = await response.json();
  return data.items.map((track: any) => ({
    id: track.id,
    name: track.name,
    artists: track.artists.map((a: any) => a.name),
    isrc: track.external_ids?.isrc,
  }));
}
