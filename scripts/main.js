const app = document.getElementById('app');

document.addEventListener('DOMContentLoaded', () => {
  if (app && typeof renderWelcome === 'function') {
    renderWelcome();
  }
});
