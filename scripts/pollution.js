// Pollution page specific JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all charts
  initializePollutionCharts();
  
  // Add counter animations
  initializeCounterAnimations();
  
  // Add scroll animations
  initializeScrollAnimations();
  
  // Add interactive features
  addInteractiveFeatures();
});

// Initialize pollution data charts
function initializePollutionCharts() {
  // Global Chart.js configuration
  Chart.defaults.font.family = 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif';
  Chart.defaults.font.size = 12;
  Chart.defaults.color = '#333';

  // Pollution Distribution Chart
  const pollutionCtx = document.getElementById('pollutionChart');
  if (pollutionCtx) {
    new Chart(pollutionCtx, {
      type: 'doughnut',
      data: {
        labels: ['Air Pollution (PM2.5)', 'Water Pollution', 'Soil Contamination', 'Noise Pollution', 'Light Pollution'],
        datasets: [{
          label: 'Global Pollution Impact (%)',
          data: [42, 28, 18, 8, 4],
          backgroundColor: [
            '#ff6b6b', // Red for air pollution
            '#4ecdc4', // Teal for water
            '#45b7d1', // Blue for soil
            '#96ceb4', // Green for noise
            '#feca57'  // Yellow for light
          ],
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 20,
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.parsed + '% of global pollution impact';
              }
            }
          }
        }
      }
    });
  }

  // Air Quality by Country Chart
  const airQualityCtx = document.getElementById('airQualityChart');
  if (airQualityCtx) {
    new Chart(airQualityCtx, {
      type: 'bar',
      data: {
        labels: ['India', 'Pakistan', 'China', 'Bangladesh', 'Indonesia', 'Vietnam', 'Thailand', 'WHO Guideline'],
        datasets: [{
          label: 'PM2.5 Concentration (µg/m³)',
          data: [54.4, 73.7, 29.8, 65.8, 34.3, 27.2, 23.3, 5],
          backgroundColor: [
            '#ff6b6b',
            '#e57373',
            '#ef5350',
            '#f44336',
            '#e53935',
            '#d32f2f',
            '#c62828',
            '#4caf50'
          ],
          borderWidth: 1,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return 'PM2.5: ' + context.parsed.y + ' µg/m³';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'PM2.5 Concentration (µg/m³)'
            }
          }
        }
      }
    });
  }

  // Water Pollution Sources Chart
  const waterPollutionCtx = document.getElementById('waterPollutionChart');
  if (waterPollutionCtx) {
    new Chart(waterPollutionCtx, {
      type: 'pie',
      data: {
        labels: ['Plastic Waste', 'Industrial Chemicals', 'Agricultural Runoff', 'Oil Spills', 'Sewage', 'Heavy Metals'],
        datasets: [{
          label: 'Water Pollution Sources (%)',
          data: [35, 25, 20, 8, 7, 5],
          backgroundColor: [
            '#4ecdc4',
            '#45b7d1',
            '#96ceb4',
            '#feca57',
            '#ff9f40',
            '#ff6b6b'
          ],
          borderWidth: 2,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 15,
              usePointStyle: true
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.parsed + '% of water pollution';
              }
            }
          }
        }
      }
    });
  }

  // Noise Levels by Source Chart
  const noiseCtx = document.getElementById('noiseChart');
  if (noiseCtx) {
    new Chart(noiseCtx, {
      type: 'bar',
      data: {
        labels: ['Aircraft Takeoff', 'Construction', 'Traffic', 'Manufacturing', 'Rail Transport', 'WHO Limit'],
        datasets: [{
          label: 'Noise Level (dB)',
          data: [140, 110, 85, 95, 100, 65],
          backgroundColor: [
            '#ff6b6b',
            '#feca57',
            '#96ceb4',
            '#4ecdc4',
            '#45b7d1',
            '#4caf50'
          ],
          borderWidth: 1,
          borderColor: '#fff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                return 'Noise Level: ' + context.parsed.y + ' dB';
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Noise Level (dB)'
            }
          }
        }
      }
    });
  }
}

// Initialize counter animations for statistics
function initializeCounterAnimations() {
  const statValues = document.querySelectorAll('.stat-value');
  
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const statValue = entry.target;
        const finalValue = statValue.textContent;
        
        // Parse the final value
        let numericValue;
        let suffix = '';
        
        if (finalValue.includes('M')) {
          numericValue = parseFloat(finalValue.replace('M', '')) * 1000000;
          suffix = 'M';
        } else if (finalValue.includes('B')) {
          numericValue = parseFloat(finalValue.replace('B', '')) * 1000000000;
          suffix = 'B';
        } else if (finalValue.includes('%')) {
          numericValue = parseFloat(finalValue.replace('%', ''));
          suffix = '%';
        } else if (finalValue.includes('°C')) {
          numericValue = parseFloat(finalValue.replace('°C', ''));
          suffix = '°C';
        } else if (finalValue.includes('dB')) {
          numericValue = parseFloat(finalValue.replace('dB', ''));
          suffix = 'dB';
        } else {
          numericValue = parseFloat(finalValue.replace(/[^\d.]/g, ''));
          suffix = finalValue.replace(/[\d.]/g, '');
        }
        
        statValue.textContent = '0' + suffix;
        animateCounter(statValue, 0, numericValue, 2000, suffix);
        
        statsObserver.unobserve(statValue);
      }
    });
  }, { threshold: 0.5 });
  
  statValues.forEach(stat => statsObserver.observe(stat));
}

// Counter animation function
function animateCounter(element, start, end, duration, suffix) {
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function for smooth animation
    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
    const current = start + (end - start) * easeOutQuart;
    
    // Format the number based on suffix
    let displayValue;
    if (suffix === 'M') {
      displayValue = (current / 1000000).toFixed(1) + 'M';
    } else if (suffix === 'B') {
      displayValue = (current / 1000000000).toFixed(1) + 'B';
    } else if (suffix === '%') {
      displayValue = Math.round(current) + '%';
    } else if (suffix === '°C') {
      displayValue = current.toFixed(1) + '°C';
    } else if (suffix === 'dB') {
      displayValue = Math.round(current) + 'dB';
    } else {
      displayValue = Math.round(current).toLocaleString() + suffix;
    }
    
    element.textContent = displayValue;
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// Initialize scroll animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animateElements = document.querySelectorAll('.stat-card, .content-card, .chart-card, .solution-card');
  animateElements.forEach(element => {
    element.classList.add('fade-in');
    observer.observe(element);
  });
}

// Add interactive features
function addInteractiveFeatures() {
  // Add hover effects to cards
  const cards = document.querySelectorAll('.stat-card, .content-card, .chart-card, .solution-card');
  
  cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Add click tracking for analytics
  const buttons = document.querySelectorAll('.btn, .card-link');
  buttons.forEach(button => {
    button.addEventListener('click', function() {
      const action = this.textContent.trim() || this.getAttribute('href');
      console.log(`Pollution page interaction: ${action}`);
    });
  });

  // Add pollution level indicators
  addPollutionLevelIndicators();
}

// Add pollution level indicators
function addPollutionLevelIndicators() {
  const statCards = document.querySelectorAll('.stat-card');
  
  statCards.forEach(card => {
    const statValue = card.querySelector('.stat-value');
    const statLabel = card.querySelector('.stat-label');
    
    if (statValue && statLabel) {
      const value = statValue.textContent;
      const label = statLabel.textContent.toLowerCase();
      
      // Add color coding based on pollution levels
      if (label.includes('deaths') || label.includes('exposed') || label.includes('degraded')) {
        card.style.borderLeft = '5px solid #ff6b6b';
      } else if (label.includes('limit') || label.includes('guideline')) {
        card.style.borderLeft = '5px solid #4caf50';
      } else if (label.includes('noise') || label.includes('db')) {
        card.style.borderLeft = '5px solid #ff9800';
      }
    }
  });
}

// Add CSS for fade-in animation
const fadeInCSS = `
  .fade-in {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
  }
  
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }
`;

const style = document.createElement('style');
style.textContent = fadeInCSS;
document.head.appendChild(style);

// Export functions for use in other scripts
window.PollutionPage = {
  initializePollutionCharts,
  initializeCounterAnimations,
  animateCounter
};
