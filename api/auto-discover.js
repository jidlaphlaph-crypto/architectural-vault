import { XMLParser } from 'fast-xml-parser';

export default async function handler(req, res) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const rssRes = await fetch('https://www.dezeen.com/architecture/residential/feed/', {
      signal: controller.signal,
    });
    const xml = await rssRes.text();
    const parser = new XMLParser({ ignoreAttributes: false });
    const parsed = parser.parse(xml);
    const rawItems = parsed?.rss?.channel?.item || [];
    const discovered = (Array.isArray(rawItems) ? rawItems : [rawItems]).slice(0, 4).map((item, i) => ({
      id: `rss-${Date.now()}-${i}`,
      title: item.title || 'Editorial Residence',
      city: 'Global Feed',
      region: 'Europe',
      soldPrice: 2800000,
      downPaymentEst: 560000,
      soldYear: 2026,
      sqft: 4200,
      pricePerSqft: 667,
      style: 'Contemporary Editorial',
      coordinates: 'RSS Discovery',
      primaryMaterial: 'Architectural Concrete & Glass',
      worthItNote: String(item.description || '').replace(/<[^>]+>/g, '').slice(0, 180),
      heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      entryRoomId: 'exterior',
      rooms: {
        exterior: {
          name: 'Exterior View',
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
          floorPlanRect: { x: 15, y: 18, w: 70, h: 64 },
          neighbors: [],
          materialPins: [],
        },
      },
    }));
    return res.status(200).json({ discovered });
  } catch (err) {
    return res.status(502).json({ error: err.message });
  } finally {
    clearTimeout(timeout);
  }
}
