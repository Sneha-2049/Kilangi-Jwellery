// Header icons interaction
document.querySelectorAll('.header-icons svg').forEach(icon => {
  icon.addEventListener('mouseenter', () => {
    icon.style.transform = 'scale(1.1)';
  });

  icon.addEventListener('mouseleave', () => {
    icon.style.transform = 'scale(1)';
  });

  icon.addEventListener('click', () => {
    icon.style.opacity = '0.6';
    setTimeout(() => {
      icon.style.opacity = '1';
    }, 200);
  });
});

// Mobile chips active toggle
const chips = document.querySelectorAll('.chip');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
  });
});
// product-card-zoom-effect
document.querySelectorAll('.product-card img').forEach(img => {
  img.addEventListener('mouseenter', () => {
    img.style.transform = 'scale(1.05)';
  });

  img.addEventListener('mouseleave', () => {
    img.style.transform = 'scale(1)';
  });
});

// Auto-scroll reviews on mobile
const reviewsGrid = document.querySelector('.reviews-grid');

if (reviewsGrid) {
  let isDown = false;
  let startX;
  let scrollLeft;

  reviewsGrid.addEventListener('mousedown', e => {
    isDown = true;
    startX = e.pageX - reviewsGrid.offsetLeft;
    scrollLeft = reviewsGrid.scrollLeft;
  });

  reviewsGrid.addEventListener('mouseleave', () => {
    isDown = false;
  });

  reviewsGrid.addEventListener('mouseup', () => {
    isDown = false;
  });

  reviewsGrid.addEventListener('mousemove', e => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - reviewsGrid.offsetLeft;
    const walk = (x - startX) * 2;
    reviewsGrid.scrollLeft = scrollLeft - walk;
  });
}
// Fade-in on load
document.body.style.opacity = 0;
window.onload = () => {
  document.body.style.transition = 'opacity 0.6s ease';
  document.body.style.opacity = 1;
};
// tab-activation
const bestsellerTabs = document.querySelectorAll('.bestseller-tabs button');

if (bestsellerTabs.length > 0) {
  bestsellerTabs.forEach(tab => tab.classList.remove('active'));
  bestsellerTabs[0].classList.add('active');
}

bestsellerTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    bestsellerTabs.forEach(t => t.classList.remove('active'));

    tab.classList.add('active');
  });
});
