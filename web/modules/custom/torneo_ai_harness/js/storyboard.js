(function (Drupal, once) {
  Drupal.behaviors.aiisNavigation = {
    attach(context) {
      once('aiis-navigation', '.aiis-menu-toggle', context).forEach((button) => {
        button.addEventListener('click', () => {
          const links = document.querySelector('.aiis-nav-links');
          const expanded = button.getAttribute('aria-expanded') === 'true';
          button.setAttribute('aria-expanded', String(!expanded));
          button.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
          links?.classList.toggle('is-open', !expanded);
        });
      });
      once('aiis-navigation-links', '.aiis-nav-links a', context).forEach((link) => {
        link.addEventListener('click', () => {
          const button = document.querySelector('.aiis-menu-toggle');
          document.querySelector('.aiis-nav-links')?.classList.remove('is-open');
          button?.setAttribute('aria-expanded', 'false');
          button?.setAttribute('aria-label', 'Open navigation');
        });
      });
    },
  };
})(Drupal, once);
