const site = 'https://pathweave.in';
const channels = new Set(['email', 'phone', 'whatsapp', 'linkedin']);
const sections = new Set([
  'home', 'about', 'businessos', 'contact', 'diagnostic', 'government-advisory',
  'how-we-work', 'insights', 'locations', 'manufacturing-advisory', 'peopleos',
  'skillhubos', 'other',
]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.origin !== site || url.pathname !== '/_metrics/contact') {
      return new Response(null, { status: 404 });
    }
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (request.headers.get('Origin') !== site) {
      return new Response(null, { status: 403 });
    }

    const channel = url.searchParams.get('channel');
    const section = url.searchParams.get('section');
    if (!channels.has(channel) || !sections.has(section)) {
      return new Response(null, { status: 400 });
    }

    const day = new Date().toISOString().slice(0, 10);
    await env.CONTACT_METRICS.prepare(
      'INSERT INTO contact_clicks (day, section, channel, clicks) VALUES (?, ?, ?, 1) ' +
      'ON CONFLICT (day, section, channel) DO UPDATE SET clicks = clicks + 1',
    ).bind(day, section, channel).run();
    return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store' } });
  },
};
