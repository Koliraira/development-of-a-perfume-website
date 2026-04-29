document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const dotsContainer = document.getElementById('sliderDots');

  let currentSlide = 0;
  let slideInterval;

  function createDots() {
    slides.forEach((_, index) => {
      const dot = document.createElement('span');
      dot.addEventListener('click', () => goToSlide(index));
      dotsContainer.appendChild(dot);
    });
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('span');
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[currentSlide]) {
      dots[currentSlide].classList.add('active');
    }
  }

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
    updateDots();
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  function prevSlideFn() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
  }

  function goToSlide(index) {
    currentSlide = index;
    showSlide(index);
  }

  function startSlider() {
    slideInterval = setInterval(nextSlide, 3000);
  }

  function stopSlider() {
    clearInterval(slideInterval);
  }

  // Инициализация
  createDots();
  showSlide(currentSlide);
  startSlider();

  nextBtn.addEventListener('click', () => {
    stopSlider();
    nextSlide();
    startSlider();
  });

  prevBtn.addEventListener('click', () => {
    stopSlider();
    prevSlideFn();
    startSlider();
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const buttons = document.querySelectorAll('.product-card button');

  buttons.forEach(button => {
    button.addEventListener('click', function () {
      const card = button.closest('.product-card');
      const title = card.querySelector('h2').textContent;
      const type = card.querySelector('.type').textContent;
      const description = card.querySelectorAll('p')[1].textContent;
      const priceText = card.querySelector('.price').textContent;
      const price = parseInt(priceText.replace(/\D/g, ''), 10); // Убираем "Цена: " и "₽"
      const image = card.querySelector('img').getAttribute('src');

      const product = { title, type, description, price, image };

      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(product);
      localStorage.setItem('cart', JSON.stringify(cart));

      alert('Товар добавлен в корзину!');
    });
  });
});


