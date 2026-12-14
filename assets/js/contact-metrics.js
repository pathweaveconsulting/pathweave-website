(() => {
  if (!navigator.sendBeacon || navigator.globalPrivacyControl === true) return;

  const origin = window.location.origin;
  const sections = new Set([
    'home', 'about', 'businessos', 'contact', 'diagnostic', 'government-advisory',
    'how-we-work', 'insights', 'locations', 'manufacturing-advisory', 'peopleos',
    'skillhubos',
  ]);

  let source = new URL(window.location.href);
  if (source.pathname === '/contact/' && document.referrer) {
    const referrer = new URL(document.referrer);
    if (referrer.origin === origin) source = referrer;
  }
  const firstSegment = source.pathname.split('/')[1] || 'home';
  const section = sections.has(firstSegment) ? firstSegment : 'other';

  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('main a[href]');
    if (!event.isTrusted || !link) return;

    const url = new URL(link.href, origin);
    let channel;
    if (url.protocol === 'mailto:') channel = 'email';
    else if (url.protocol === 'tel:') channel = 'phone';
    else if (url.hostname === 'wa.me') channel = 'whatsapp';
    else if (link.classList.contains('contact-card') && url.hostname === 'www.linkedin.com') channel = 'linkedin';
    else return;

    const label = new URLSearchParams({ channel, section });
    navigator.sendBeacon('/_metrics/contact?' + label);
  });
})();
