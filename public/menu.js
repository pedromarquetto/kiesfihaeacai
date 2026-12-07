function getFlavorFromUrl() {
  return /^\/acai\/?$/.test(window.location.pathname) ? 'acai' : 'esfiha';
}

const page = document.documentElement;
page.dataset.flavor = getFlavorFromUrl();

document.addEventListener('DOMContentLoaded', () => {
  const hero = document.querySelector('.hero');
  const flavorSwitch = hero.querySelector('.flavor-switch');
  const flavorButtons = hero.querySelectorAll('[data-flavor-choice]');
  const flavorStories = hero.querySelectorAll('.hero-story');

  function showFlavor(flavor) {
    page.dataset.flavor = flavor;

    for (const button of flavorButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.flavorChoice === flavor));
    }

    for (const story of flavorStories) {
      story.setAttribute('aria-hidden', String(story.dataset.flavorPanel !== flavor));
    }
  }

  for (const button of flavorButtons) {
    button.addEventListener('click', () => {
      const flavor = button.dataset.flavorChoice;
      const path = `/${flavor}`;

      if (window.location.pathname !== path) {
        window.history.pushState(null, '', path);
      }

      showFlavor(flavor);
    });
  }

  window.addEventListener('popstate', () => showFlavor(getFlavorFromUrl()));
  showFlavor(getFlavorFromUrl());
  flavorSwitch.hidden = false;
});
