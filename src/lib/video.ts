/**
 * Convierte un enlace normal de YouTube o Vimeo en su versión para insertar.
 * Devuelve null si el enlace no es de esos sitios.
 */
export function urlVideoInsertable(enlace: string | null): string | null {
  if (!enlace?.trim()) return null;
  let url: URL;
  try {
    url = new URL(enlace.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  const host = url.hostname.replace(/^(www|m)\./, "");
  const partes = url.pathname.split("/").filter(Boolean);

  let youtube: string | null = null;
  if (host === "youtu.be") {
    youtube = partes[0] ?? null;
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    youtube = ["shorts", "embed", "live"].includes(partes[0])
      ? (partes[1] ?? null)
      : url.searchParams.get("v");
  }
  if (youtube && /^[\w-]{11}$/.test(youtube)) {
    return `https://www.youtube-nocookie.com/embed/${youtube}`;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const i = partes.findIndex((p) => /^\d+$/.test(p));
    if (i === -1) return null;
    // Los vídeos ocultos llevan una clave detrás del número o en ?h=
    const clave = url.searchParams.get("h") ?? partes[i + 1];
    const h = clave && /^[a-f0-9]+$/i.test(clave) ? `&h=${clave}` : "";
    return `https://player.vimeo.com/video/${partes[i]}?dnt=1${h}`;
  }
  return null;
}
