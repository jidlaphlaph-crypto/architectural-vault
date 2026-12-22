export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST required' });
  const { url } = req.body || {};
  if (!url || !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: 'Valid http(s) URL required' });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'ARCHVAULT-Bot/1.0' },
    });
    const html = await response.text();
    const titleMatch =
      html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) ||
      html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = html.match(/<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i);
    const images = [...html.matchAll(/<img[^>]+src=["'](https?:\/\/[^"']+)["']/gi)]
      .map((m) => m[1])
      .filter((src) => !/(logo|avatar|icon|sprite|\.svg)/i.test(src))
      .slice(0, 4);

    return res.status(200).json({
      title: titleMatch ? titleMatch[1].trim() : 'Extracted Residence',
      worthItNote: descMatch ? descMatch[1].trim() : 'Extracted via ARCHVAULT live URL parser.',
      images,
      sourceUrl: url,
    });
  } catch (err) {
    return res.status(502).json({ error: err.name === 'AbortError' ? 'Timeout (6s)' : err.message });
  } finally {
    clearTimeout(timeout);
  }
}
