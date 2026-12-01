/** Latest episodes from the church podcast's YouTube channel, read at build time.
 *  The nightly rebuild keeps this fresh. If YouTube can't be reached, the page
 *  just shows the subscribe button. */
export interface Episode { id: string; title: string; published: string }

const decode = (s: string) =>
  s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export async function getEpisodes(channelId: string, limit = 6): Promise<Episode[]> {
  if (!channelId) return [];
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    const xml = await res.text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, limit).map(([, e]) => ({
      id: e.match(/<yt:videoId>([^<]+)/)?.[1] ?? '',
      title: decode(e.match(/<title>([^<]+)/)?.[1] ?? ''),
      published: e.match(/<published>([^<]+)/)?.[1] ?? '',
    })).filter((e) => e.id);
  } catch {
    return [];
  }
}
