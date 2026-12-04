export async function getPreviewByIsrc(isrc: string): Promise<string | null> {
  const response = await fetch(`https://api.deezer.com/track/isrc:${isrc}`);

  if (!response.ok) {
    console.warn(`Deezer lookup failed for ${isrc}: ${response.status}`);
    return null;
  }
  const data = await response.json();

  if (data.error) {
    return null;
  }
  if (!data.preview) {
    return null;
  }
  return data.preview;
}
