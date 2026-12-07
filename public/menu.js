const hero = document.querySelector('.hero');
const flavorSwitch = hero.querySelector('.flavor-switch');
const flavorButtons = [...flavorSwitch.querySelectorAll('[data-flavor-choice]')];
const flavorStories = [...hero.querySelectorAll('.hero-story')];

for (const button of flavorButtons) {
  button.addEventListener('click', () => {
    const flavor = button.dataset.flavorChoice;
    hero.dataset.flavor = flavor;

    for (const choice of flavorButtons) {
      choice.setAttribute('aria-pressed', String(choice === button));
    }

    for (const story of flavorStories) {
      story.setAttribute('aria-hidden', String(story.dataset.flavorPanel !== flavor));
    }
  });
}

flavorSwitch.hidden = false;
