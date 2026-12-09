const page = document.documentElement;
const routes = JSON.parse(document.getElementById('page-routes').textContent);
const siteIcon = document.getElementById('site-icon');
const heroTitle = document.getElementById('hero-title');
const esfihaDescription = document.getElementById('esfiha-description');
const flavorLinks = document.querySelectorAll('[data-flavor-choice]');
const flavorStories = document.querySelectorAll('.hero-story');

function showPage(path) {
  const { flavor, title, heading, esfihaCopy } = routes[path] || routes['/'];
  page.dataset.flavor = flavor;
  document.title = title;
  heroTitle.textContent = heading;
  esfihaDescription.textContent = esfihaCopy;
  siteIcon.setAttribute('href', flavor === 'acai' ? '/favicon-acai.ico' : '/favicon.ico');

  for (const link of flavorLinks) {
    link.setAttribute('aria-current', String(link.dataset.flavorChoice === flavor));
  }
  for (const story of flavorStories) {
    story.setAttribute('aria-hidden', String(story.dataset.flavorPanel !== flavor));
  }
}

function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

for (const link of flavorLinks) {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || !isPlainClick(event)) return;
    event.preventDefault();
    const path = link.pathname;
    if (location.pathname === path) return;

    showPage(path);
    history.pushState(null, '', path + location.search);
  });
}

window.addEventListener('popstate', () => showPage(location.pathname));

function trackOutboundClick(event) {
  const link = event.target.closest('a[data-ga-event]');
  if (!link || event.defaultPrevented || typeof window.gtag !== 'function') return;

  const { gaEvent, gaLocation } = link.dataset;
  const data = {
    send_to: 'G-34SPKTVNQ4',
    button_location: gaLocation,
    page_path: location.pathname,
    flavor: page.dataset.flavor,
  };

  if (gaEvent === 'order_click' && isPlainClick(event)) {
    event.preventDefault();
    const timeout = 250;
    let navigated = false;
    const navigate = () => {
      if (navigated) return;
      navigated = true;
      window.clearTimeout(timer);
      window.location.assign(link.href);
    };
    const timer = window.setTimeout(navigate, timeout);
    data.event_callback = navigate;
    data.event_timeout = timeout;
  }

  window.gtag('event', gaEvent, data);
}

document.addEventListener('click', trackOutboundClick);
document.addEventListener('auxclick', (event) => {
  if (event.button === 1) trackOutboundClick(event);
});
