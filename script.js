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

            // Here you would typically send the form data to a server
            // For this example, we'll just log it to the console for testing purposes
            console.log('Form submitted:', { name, email, phone, message });

            // Show a simple alert (in a real application, you'd want to show a more user-friendly message)
            alert('Thank you for your message! We will get back to you soon.');

            // Clear the form
            form.reset();
        });
    }

    // Simple image gallery lightbox
    const galleryItems = document.querySelectorAll('.gallery-item img');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const lightbox = document.createElement('div');
            lightbox.id = 'lightbox';
            document.body.appendChild(lightbox);

            const img = document.createElement('img');
            img.src = item.src;
            
            const caption = document.createElement('p');
            caption.textContent = item.alt;

            lightbox.appendChild(img);
            lightbox.appendChild(caption);

            lightbox.addEventListener('click', () => {
                document.body.removeChild(lightbox);
            });
        });
    });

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
  
  