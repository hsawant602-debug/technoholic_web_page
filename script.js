// No video URL was supplied with the poster. Set this only when one is provided.
const previousEditionVideoUrl = '';

document.querySelectorAll('[data-open]').forEach(button => {
  button.addEventListener('click', () => document.getElementById(button.dataset.open).showModal());
});

document.querySelectorAll('.details').forEach(button => {
  button.addEventListener('click', () => {
    document.getElementById('event-dialog-title').textContent = button.dataset.event;
    document.getElementById('event-dialog-tagline').textContent = button.dataset.tagline;
    document.getElementById('event-dialog-count').textContent = button.dataset.count;
    document.getElementById('event-dialog').showModal();
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
});

document.getElementById('video-button').addEventListener('click', () => {
  if (previousEditionVideoUrl) window.open(previousEditionVideoUrl, '_blank', 'noopener,noreferrer');
  else document.getElementById('video-dialog').showModal();
});

document.getElementById('registration-form').addEventListener('submit', event => {
  event.preventDefault();
  event.currentTarget.querySelector('.form-message').hidden = false;
});
