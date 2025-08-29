
//carrusel

document.addEventListener('DOMContentLoaded', () => {
  const slidesContainer = document.getElementById('slides');
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  let currentIndex = 0;

  function updateCarousel() {
    const offset = -currentIndex * 100;
    slidesContainer.style.transform = `translateX(${offset}%)`;
  }

  function moveSlide(direction) {
    currentIndex = (currentIndex + direction + totalSlides) % totalSlides;
    updateCarousel();
  }

  document.querySelector('.prev').addEventListener('click', () => moveSlide(-1));
  document.querySelector('.next').addEventListener('click', () => moveSlide(1));
});

//despliege de blogs recientes

document.addEventListener('DOMContentLoaded', () => {
  const postCards = document.querySelectorAll('.post-card');

  postCards.forEach(card => {
    const header = card.querySelector('.post-header');
    const body = card.querySelector('.post-body');

    body.style.maxHeight = '0px';
    body.style.overflow = 'hidden';
    body.style.transition = 'max-height 0.5s ease, opacity 0.5s ease';
    body.style.opacity = '0';

    header.addEventListener('click', () => {
      const isOpen = card.classList.contains('open');

      if (isOpen) {
        body.style.maxHeight = '0px';
        body.style.opacity = '0';
        card.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px';
        body.style.opacity = '1';
        card.classList.add('open');
      }
    });
  });
});
