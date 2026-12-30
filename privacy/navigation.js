const menu = document.getElementById('site-menu');
const openMenu = document.querySelector('[aria-controls="site-menu"]');
const closeMenu = menu.querySelector('[aria-label="Close menu"]');

openMenu.addEventListener('click', () => menu.showModal());
closeMenu.addEventListener('click', () => menu.close());
