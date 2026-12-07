// Photo galleries: masonry layout plus a click-to-enlarge lightbox.
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.photo-grid');
  if (!grid) return;
  const images = Array.from(grid.querySelectorAll('.photo-item img'));

  // Fade each photo in once it has loaded; let very wide shots span two columns.
  images.forEach(img => {
    const reveal = () => {
      if (img.naturalWidth / img.naturalHeight >= 2) img.parentElement.classList.add('wide');
      img.dataset.loaded = 'true';
    };
    if (img.complete) reveal();
    else img.addEventListener('load', reveal, { once: true });
  });

  // Masonry packs the photos into columns. If the library failed to load, the
  // photos simply stay in a plain wrapping grid.
  if (window.Masonry && window.imagesLoaded) {
    const masonry = new Masonry(grid, {
      itemSelector: '.photo-item',
      columnWidth: '.grid-sizer',
      gutter: '.gutter-sizer',
      percentPosition: true,
      transitionDuration: 0
    });
    imagesLoaded(grid).on('progress', () => masonry.layout());
  }

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  let current = 0;

  const show = index => {
    current = (index + images.length) % images.length;
    lightboxImg.src = images[current].src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const hide = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  images.forEach((img, index) => img.addEventListener('click', () => show(index)));
  document.getElementById('lightbox-close').addEventListener('click', hide);
  document.getElementById('lightbox-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => show(current + 1));
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) hide();
  });
  document.addEventListener('keydown', event => {
    if (!lightbox.classList.contains('active')) return;
    if (event.key === 'Escape') hide();
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
});
