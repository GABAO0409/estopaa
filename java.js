// Seleciona elementos
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

// Ativa/desativa menu mobile ao clicar no botão
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  // Alterna aria-label para acessibilidade
  if (nav.classList.contains('open')) {
    menuToggle.setAttribute('aria-label', 'Fechar menu');
  } else {
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  }
});

// Scroll suave para os links do menu
document.querySelectorAll('nav ul li a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
      // Fecha menu mobile após clicar
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      }
    }
  });
});
