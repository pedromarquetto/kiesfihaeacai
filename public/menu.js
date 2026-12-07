const filters = document.querySelector('.filters');
const filterButtons = [...filters.querySelectorAll('[data-filter]')];
const products = [...document.querySelectorAll('.product')];
const menuStatus = document.querySelector('#menu-status');

function showCategory(category, announce = true) {
  let count = 0;

  for (const product of products) {
    const matches = category === 'destaques'
      ? product.hasAttribute('data-featured')
      : product.dataset.category === category;
    product.hidden = !matches;
    count += Number(matches);
  }

  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  }

  if (announce) {
    menuStatus.textContent = count === 1 ? '1 item no cardápio.' : `${count} itens no cardápio.`;
  }
}

for (const button of filterButtons) {
  button.addEventListener('click', () => showCategory(button.dataset.filter));
}

showCategory('destaques', false);
filters.hidden = false;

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
