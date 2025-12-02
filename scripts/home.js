// Home page specific JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
  // Animate hero stats on page load
  animateHeroStats();
  
  // Add hover effects to overview cards
  addCardHoverEffects();
  
  // Initialize counter animations
  initializeCounters();
  
  // Add parallax effect to hero section
  addParallaxEffect();
  
  // Initialize enhanced statistics animations
  initializeEnhancedStats();
});

// Animate hero statistics
function animateHeroStats() {
  const statNumbers = document.querySelectorAll('.hero-stats .stat-number');
  
  statNumbers.forEach((stat, index) => {
    const finalValue = stat.textContent;
    const isPercentage = finalValue.includes('%');
    const isTemperature = finalValue.includes('°C');
    const isBillion = finalValue.includes('B');
    const isMillion = finalValue.includes('M');
    
    let numericValue = parseFloat(finalValue.replace(/[^\d.]/g, ''));
    
    if (isBillion) numericValue *= 1000000000;
    if (isMillion) numericValue *= 1000000;
    
    stat.textContent = '0';
    
    setTimeout(() => {
      animateCounter(stat, 0, numericValue, 2000, finalValue);
    }, index * 200);
  });
}

// Counter animation function
function animateCounter(element, start, end, duration, originalText) {
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = start + (end - start) * easeOutQuart;
    
    // Format the number based on original text
    let displayValue;
    if (originalText.includes('B')) {
      displayValue = (current / 1000000000).toFixed(1) + 'B';
    } else if (originalText.includes('M')) {
      displayValue = (current / 1000000).toFixed(1) + 'M';
    } else if (originalText.includes('%')) {
      displayValue = Math.round(current) + '%';
    } else if (originalText.includes('°C')) {
      displayValue = current.toFixed(1) + '°C';
    } else {
      displayValue = Math.round(current).toLocaleString();
    }
    
    element.textContent = displayValue;
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = originalText;
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// Add hover effects to overview cards
function addCardHoverEffects() {
  const cards = document.querySelectorAll('.overview-card, .stat-card, .research-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
}

// Initialize counter animations for stats section
function initializeCounters() {
  const statValues = document.querySelectorAll('.stat-value');
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statValue = entry.target;
        const finalValue = statValue.textContent;
        const numericValue = parseFloat(finalValue.replace(/[^\d.]/g, ''));
        
        statValue.textContent = '0';
        animateCounter(statValue, 0, numericValue, 1500, finalValue);
        
        statsObserver.unobserve(statValue);
      }
    });
  }, { threshold: 0.5 });
  
  statValues.forEach(stat => statsObserver.observe(stat));
}

// Add parallax effect to hero section
function addParallaxEffect() {
  const heroSection = document.querySelector('.hero-section');
  if (!heroSection) return;
  
  const parallaxElements = heroSection.querySelectorAll('.hero-content > *');
  
  window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    
    parallaxElements.forEach((element, index) => {
      const speed = (index + 1) * 0.1;
      element.style.transform = `translateY(${rate * speed}px)`;
    });
  });
}

// Add typing effect to hero title
function addTypingEffect() {
  const heroTitle = document.querySelector('.hero-section h1');
  if (!heroTitle) return;
  
  const originalText = heroTitle.textContent;
  heroTitle.textContent = '';
  
  let i = 0;
  const typeWriter = () => {
    if (i < originalText.length) {
      heroTitle.textContent += originalText.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    }
  };
  
  setTimeout(typeWriter, 500);
}

// Add floating animation to hero stats
function addFloatingAnimation() {
  const statItems = document.querySelectorAll('.hero-stats .stat-item');
  
  statItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.2}s`;
    item.classList.add('floating');
  });
}

// Add CSS for floating animation
const floatingCSS = `
  @keyframes floating {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }
  
  .floating {
    animation: floating 3s ease-in-out infinite;
  }
`;

// Inject floating CSS
const style = document.createElement('style');
style.textContent = floatingCSS;
document.head.appendChild(style);

// Initialize floating animation
document.addEventListener('DOMContentLoaded', addFloatingAnimation);

// Add click tracking for analytics (placeholder)
function trackClick(element, action) {
  console.log(`Tracked: ${action} on ${element}`);
  // Here you would integrate with your analytics service
}

// Add click tracking to buttons and links
document.addEventListener('DOMContentLoaded', function() {
  const buttons = document.querySelectorAll('.btn, .card-link');
  
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const action = this.textContent.trim() || this.getAttribute('href');
      trackClick(this, action);
    });
  });
});

// Add smooth reveal animation for sections
function addRevealAnimation() {
  const sections = document.querySelectorAll('.overview-section, .stats-section, .research-section, .cta-section');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1 });
  
  sections.forEach(section => {
    section.classList.add('reveal-section');
    revealObserver.observe(section);
  });
}

// Add reveal CSS
const revealCSS = `
  .reveal-section {
    opacity: 0;
    transform: translateY(50px);
    transition: all 0.8s ease;
  }
  
  .reveal-section.revealed {
    opacity: 1;
    transform: translateY(0);
  }
`;

const revealStyle = document.createElement('style');
revealStyle.textContent = revealCSS;
document.head.appendChild(revealStyle);

// Initialize reveal animation
document.addEventListener('DOMContentLoaded', addRevealAnimation);

// Add loading animation
function addLoadingAnimation() {
  const loader = document.createElement('div');
  loader.className = 'page-loader';
  loader.innerHTML = `
    <div class="loader-content">
      <div class="loader-spinner"></div>
      <p>Loading Environmental Data...</p>
    </div>
  `;
  
  loader.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(135deg, #f0f8f5 0%, #e8f5e9 100%);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 9999;
    transition: opacity 0.5s ease;
  `;
  
  document.body.appendChild(loader);
  
  // Hide loader when page is loaded
  window.addEventListener('load', function() {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.remove();
      }, 500);
    }, 1000);
  });
}

// Initialize loading animation
document.addEventListener('DOMContentLoaded', addLoadingAnimation);

// Enhanced Statistics Animation Functions
function initializeEnhancedStats() {
  // Create intersection observer for statistics
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateStatCard(entry.target);
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
  });

  // Observe all stat cards
  const statCards = document.querySelectorAll('.stat-card');
  statCards.forEach(card => {
    observer.observe(card);
  });

  // Animate summary cards
  const summaryCards = document.querySelectorAll('.summary-card');
  summaryCards.forEach((card, index) => {
    observer.observe(card);
    card.style.animationDelay = `${index * 0.2}s`;
  });
}

function animateStatCard(card) {
  if (card.classList.contains('animated')) return;
  
  card.classList.add('animated');
  
  // Animate the stat value
  const statValue = card.querySelector('.stat-value');
  if (statValue) {
    const finalValue = statValue.textContent;
    const numericValue = parseFloat(finalValue.replace(/[^\d.-]/g, ''));
    const suffix = finalValue.replace(/[\d.-]/g, '');
    
    if (!isNaN(numericValue)) {
      animateNumber(statValue, 0, numericValue, suffix, 2000);
    }
  }
  
  // Animate trend indicators
  const trend = card.querySelector('.stat-trend');
  if (trend) {
    setTimeout(() => {
      trend.style.opacity = '0';
      trend.style.transform = 'translateY(20px)';
      trend.style.transition = 'all 0.6s ease';
      
      setTimeout(() => {
        trend.style.opacity = '1';
        trend.style.transform = 'translateY(0)';
      }, 100);
    }, 1000);
  }
  
  // Add entrance animation
  card.style.opacity = '0';
  card.style.transform = 'translateY(30px)';
  card.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  
  setTimeout(() => {
    card.style.opacity = '1';
    card.style.transform = 'translateY(0)';
  }, 100);
}

function animateNumber(element, start, end, suffix, duration) {
  const startTime = performance.now();
  
  function updateNumber(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const currentValue = start + (end - start) * easeOutQuart;
    
    // Format the number based on its size
    let displayValue;
    if (end >= 1000000000) {
      displayValue = (currentValue / 1000000000).toFixed(1) + 'B';
    } else if (end >= 1000000) {
      displayValue = (currentValue / 1000000).toFixed(1) + 'M';
    } else if (end >= 1000) {
      displayValue = (currentValue / 1000).toFixed(1) + 'K';
    } else if (end < 1) {
      displayValue = currentValue.toFixed(1);
    } else {
      displayValue = Math.round(currentValue);
    }
    
    element.textContent = displayValue + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(updateNumber);
    } else {
      element.textContent = end + suffix;
    }
  }
  
  requestAnimationFrame(updateNumber);
}
