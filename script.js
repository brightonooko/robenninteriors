document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        menuToggle.classList.toggle('active');
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Form submission handling
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');

            alert('Thank you for your message! We will get back to you soon.');

            // Clear the form
            form.reset();
        });
    }

    // Shared modal for featured projects and gallery items
    const modalOverlay = createModal();
    const modalImage = modalOverlay.querySelector('.modal img');
    const modalTitle = modalOverlay.querySelector('.modal-title');
    const modalDescription = modalOverlay.querySelector('.modal-description');
    const prevButton = modalOverlay.querySelector('.modal-nav-prev');
    const nextButton = modalOverlay.querySelector('.modal-nav-next');
    const modalState = {
      images: [],
      index: 0,
      imageAlt: 'Project image'
    };
    let lastFocusedElement = null;

    function createModal() {
      let overlay = document.querySelector('.modal-overlay');

      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Project details');
        overlay.tabIndex = -1;
        overlay.innerHTML = `
          <div class="modal">
            <button class="modal-close" aria-label="Close dialog">&times;</button>
            <div class="modal-media">
              <button class="modal-nav modal-nav-prev" aria-label="Previous image">&#10094;</button>
              <img src="" alt="">
              <button class="modal-nav modal-nav-next" aria-label="Next image">&#10095;</button>
            </div>
            <div class="modal-body">
              <h3 class="modal-title"></h3>
              <p class="modal-description"></p>
            </div>
          </div>
        `;
        document.body.appendChild(overlay);
      }

      overlay.addEventListener('click', (event) => {
        if (event.target === overlay) {
          closeModal();
        }
      });

      overlay.querySelector('.modal-close').addEventListener('click', closeModal);

      return overlay;
    }

    function openModal(data) {
      const { images, imageAlt, title, description } = data;

      modalState.images = buildImageSet(images);
      modalState.index = 0;
      modalState.imageAlt = imageAlt || 'Project image';

      modalTitle.textContent = title || imageAlt || 'Project details';
      modalDescription.textContent = description || '';

      lastFocusedElement = document.activeElement;
      modalOverlay.classList.add('show');
      document.body.style.overflow = 'hidden';
      modalOverlay.focus();

      document.addEventListener('keydown', handleKeyDown);
      updateModalImage();
    }

    function closeModal() {
      modalOverlay.classList.remove('show');
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);

      if (lastFocusedElement) {
        lastFocusedElement.focus();
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeModal();
      } else if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'ArrowLeft') {
        goToPrev();
      }
    }

    function buildImageSet(imageArray) {
      return imageArray.filter(src => src);
    }

    function updateModalImage() {
      if (!modalState.images.length) return;
      const src = modalState.images[modalState.index];
      if (src) {
        modalImage.src = src;
        modalImage.alt = modalState.imageAlt || 'Project image';
      }
    }

    function goToNext() {
      if (!modalState.images.length) return;
      modalState.index = (modalState.index + 1) % modalState.images.length;
      updateModalImage();
    }

    function goToPrev() {
      if (!modalState.images.length) return;
      modalState.index = (modalState.index - 1 + modalState.images.length) % modalState.images.length;
      updateModalImage();
    }

    function extractItemData(item) {
      const img = item.querySelector('img');
      const images = [
        item.getAttribute('data-image-1') || item.getAttribute('data-image') || '',
        item.getAttribute('data-image-2') || '',
        item.getAttribute('data-image-3') || '',
        item.getAttribute('data-image-4') || '',
        item.getAttribute('data-image-5') || ''
      ];
      return {
        images: images,
        imageAlt: img?.alt || item.getAttribute('data-title') || 'Project image',
        title: item.getAttribute('data-title') || item.querySelector('h3')?.textContent?.trim() || img?.alt || '',
        description: item.getAttribute('data-description') || item.querySelector('p')?.textContent?.trim() || ''
      };
    }

    function bindModalTriggers() {
      const clickableItems = document.querySelectorAll('.project-item, .gallery-item');

      clickableItems.forEach((item) => {
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');

        const openItemModal = () => openModal(extractItemData(item));

        item.addEventListener('click', openItemModal);
        item.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openItemModal();
          }
        });
      });
    }

    prevButton.addEventListener('click', goToPrev);
    nextButton.addEventListener('click', goToNext);

    bindModalTriggers();

    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial-item');
    let currentTestimonial = 0;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active', 'previous');
            
            if (i === index) {
                testimonial.classList.add('active');
            } else if (i === (index - 1 + testimonials.length) % testimonials.length) {
                testimonial.classList.add('previous');
            }
        });
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }

    // Change testimonial every 5 seconds
    setInterval(nextTestimonial, 5000);

    // Initially show the first testimonial
    showTestimonial(currentTestimonial);
});

document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter-container")
  
    // Track which counters have already been animated
    const animatedCounters = new Set()
  
    // Set up the Intersection Observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // If the counter is visible and hasn't been animated yet
          if (entry.isIntersecting && !animatedCounters.has(entry.target)) {
            animatedCounters.add(entry.target)
            animateCounter(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )
  
    // Observe all counter elements
    counters.forEach((counter) => {
      observer.observe(counter)
    })
  
    // Function to animate the counter
    function animateCounter(counterElement) {
      const numberElement = counterElement.querySelector(".number")
      const targetValue = Number.parseInt(counterElement.dataset.target)
      const duration = Number.parseInt(counterElement.dataset.duration) || 2000
  
      let startTime = null
      const startValue = 0
  
      function step(timestamp) {
        if (!startTime) startTime = timestamp
        const progress = Math.min((timestamp - startTime) / duration, 1)
        const currentCount = Math.floor(progress * (targetValue - startValue) + startValue)
  
        numberElement.textContent = currentCount
  
        if (progress < 1) {
          window.requestAnimationFrame(step)
        } else {
          numberElement.textContent = targetValue
        }
      }
  
      window.requestAnimationFrame(step)
    }
  })
  
  