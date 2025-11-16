// Typing Effect with Cursor + Character Explosion
class TypingEffect {
  constructor(element, texts, typeSpeed = 100, deleteSpeed = 50, pauseTime = 1500) {
    this.element = element;
    this.texts = texts;
    this.typeSpeed = typeSpeed;
    this.deleteSpeed = deleteSpeed;
    this.pauseTime = pauseTime;

    this.textIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;

    this.cursor = document.createElement("span");
    this.cursor.className = "typing-cursor";

    this.init();
  }

  init() {
    this.element.textContent = "";
    this.element.appendChild(this.cursor);
    this.type();
  }

  explodeCharacter(x, y) {
    const num = 8;
    for (let i = 0; i < num; i++) {
      const p = document.createElement("div");
      p.className = "explosion-particle";

      p.style.left = `${x}px`;
      p.style.top = `${y}px`;

      // Tạo hướng bay random
      p.style.setProperty("--dx", (Math.random() - 0.5) * 2);
      p.style.setProperty("--dy", (Math.random() - 0.5) * 2);

      document.body.appendChild(p);

      setTimeout(() => p.remove(), 700);
    }
  }

  type() {
    const currentText = this.texts[this.textIndex];

    if (!this.isDeleting) {
      // Gõ chữ
      this.element.textContent = currentText.substring(0, this.charIndex + 1);
      this.element.appendChild(this.cursor);

      this.charIndex++;

      if (this.charIndex === currentText.length) {
        setTimeout(() => {
          this.isDeleting = true;
          this.type();
        }, this.pauseTime);
        return;
      }

    } else {
      // Lấy vị trí ký tự bị xóa
      const rect = this.element.getBoundingClientRect();
      const letterWidth = this.element.offsetWidth / (this.charIndex || 1);
      const x = rect.left + letterWidth * this.charIndex;
      const y = rect.top + rect.height / 2;

      // Nổ tung ký tự
      this.explodeCharacter(x, y);

      // Xóa ký tự
      this.element.textContent = currentText.substring(0, this.charIndex - 1);
      this.element.appendChild(this.cursor);

      this.charIndex--;

      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.textIndex = (this.textIndex + 1) % this.texts.length;
      }
    }

    setTimeout(() => this.type(), this.isDeleting ? this.deleteSpeed : this.typeSpeed);
  }
}




// Product Gallery Filter
class ProductFilter {
  constructor() {
    this.filterButtons = document.querySelectorAll('.filter-btn');
    this.productCards = document.querySelectorAll('.product-card');
    
    this.init();
  }
  
  init() {
    this.filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const filter = e.target.getAttribute('data-filter');
        this.filterProducts(filter);
        this.updateActiveButton(e.target);
      });
    });
  }
  
  filterProducts(filter) {
    this.productCards.forEach(card => {
      const category = card.getAttribute('data-category');
      
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        setTimeout(() => {
          card.style.display = 'flex';
        }, 10);
      } else {
        card.classList.add('hidden');
        setTimeout(() => {
          if (card.classList.contains('hidden')) {
            card.style.display = 'none';
          }
        }, 300);
      }
    });
  }
  
  updateActiveButton(activeButton) {
    this.filterButtons.forEach(button => {
      button.classList.remove('active');
    });
    activeButton.classList.add('active');
  }
}


// Smooth Scrolling
class SmoothScroll {
  constructor() {
    this.init();
  }
  
  init() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        document.querySelector('.gallery').scrollIntoView({
          behavior: 'smooth'
        });
      });
    }
  }
}


// Intersection Observer for Animations
class ScrollAnimations {
  constructor() {
    this.init();
  }
  
  init() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(50px)';
      card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      observer.observe(card);
    });
    
    const sectionTitle = document.querySelector('.section-title');
    if (sectionTitle) {
      sectionTitle.style.opacity = '0';
      sectionTitle.style.transform = 'translateY(30px)';
      sectionTitle.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(sectionTitle);
    }
  }
}


// Product Card Interactions
class ProductInteractions {
  constructor() {
    this.init();
  }

  init() {
    const viewButtons = document.querySelectorAll('.view-btn');

    viewButtons.forEach(button => {
      button.addEventListener('click', () => {
        const url = button.getAttribute('data-link');
        if (url) window.location.href = url;
      });
    });
  }
}


// Parallax Effect for Hero Section
class ParallaxEffect {
  constructor() {
    this.init();
  }
  
  init() {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      const hero = document.querySelector('.hero');
      const shapes = document.querySelectorAll('.shape');
      
      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
      
      shapes.forEach((shape, index) => {
        const speed = 0.2 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
      });
    });
  }
}


// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const typingElement = document.getElementById('typing-text');
  const texts = [
    'Chào mừng bạn đến với khu vực thí nghiệm ảo',
    'Nơi biến kiến thức thành thực tiễn'
  ];
  
  new TypingEffect(typingElement, texts, 80, 50, 1500);
  
  new ProductFilter();
  new SmoothScroll();
  new ScrollAnimations();
  new ProductInteractions();
  new ParallaxEffect();
  
  document.body.style.opacity = '0';
  setTimeout(() => {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
  }, 100);
});


// Particle System
class ParticleSystem {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.init();
  }
  
  init() {
    this.canvas.style.position = 'absolute';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '1';
    
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.appendChild(this.canvas);
      this.resize();
      this.createParticles();
      this.animate();
    }
    
    window.addEventListener('resize', () => this.resize());
  }
  
  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
  
  createParticles() {
    for (let i = 0; i < 50; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.2
      });
    }
  }
  
  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      
      if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
      if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
      
      this.ctx.beginPath();
      this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
      this.ctx.fill();
    });
    
    requestAnimationFrame(() => this.animate());
  }
}


// Initialize particle system
setTimeout(() => {
  new ParticleSystem();
}, 1000);
