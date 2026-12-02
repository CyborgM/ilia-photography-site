const viewer = document.querySelector('.viewer');
const preview = viewer.querySelector('img');
const closeButton = viewer.querySelector('button');
let activePhoto;

document.querySelectorAll('.photo').forEach(photo => {
  photo.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || typeof viewer.showModal !== 'function') return;
    event.preventDefault();
    activePhoto = photo;
    preview.alt = photo.querySelector('img').alt;
    preview.src = photo.href;
    viewer.showModal();
  });
});

closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  preview.removeAttribute('src');
  activePhoto?.focus();
});
