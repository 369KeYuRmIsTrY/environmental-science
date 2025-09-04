// Mobile menu toggle functionality
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('nav ul');

mobileMenuToggle.addEventListener('click', function() {
  mobileMenuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('nav ul li a');
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    mobileMenuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// Smooth scroll functionality with offset for sticky header
for (const link of navLinks){
  link.addEventListener('click', function(e){
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      const headerHeight = document.querySelector('header').offsetHeight;
      const targetPosition = targetElement.offsetTop - headerHeight - 20; // 20px extra offset
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
      
      // Add active class to current navigation link
      navLinks.forEach(link => link.classList.remove('active'));
      this.classList.add('active');
    }
  });
}

// Global Chart.js configuration
Chart.defaults.font.family = 'Arial, sans-serif';
Chart.defaults.font.size = 12;
Chart.defaults.color = '#333';

// Pollution Chart - Global Distribution by Type
const pollutionCtx = document.getElementById('pollutionChart').getContext('2d');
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

// Ecology Chart - Energy Flow in Ecosystems (logarithmic scale)
const ecologyCtx = document.getElementById('ecologyChart').getContext('2d');
new Chart(ecologyCtx, {
  type: 'bar',
  data: {
    labels: ['Producers (Plants)', 'Primary Consumers (Herbivores)', 'Secondary Consumers (Carnivores)', 'Tertiary Consumers (Top Predators)'],
    datasets: [{
      label: 'Energy Available (kcal/m²/year)',
      data: [15000, 1500, 150, 15],
      backgroundColor: [
        '#66bb6a', // Green for producers
        '#42a5f5', // Blue for primary consumers
        '#ffa726', // Orange for secondary consumers
        '#ef5350'  // Red for tertiary consumers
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
            return 'Energy: ' + context.parsed.y.toLocaleString() + ' kcal/m²/year';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Energy (kcal/m²/year)'
        }
      }
    }
  }
});

// Biodiversity Chart - Global Species Distribution
const biodiversityCtx = document.getElementById('biodiversityChart').getContext('2d');
new Chart(biodiversityCtx, {
  type: 'pie',
  data: {
    labels: ['Insects (1.5M+ species)', 'Plants (390K species)', 'Fish (35K species)', 'Birds (11K species)', 'Mammals (6.5K species)', 'Reptiles (10K species)', 'Amphibians (7K species)'],
    datasets: [{
      label: 'Estimated Species Count',
      data: [1500000, 390000, 35000, 11000, 6500, 10000, 7000],
      backgroundColor: [
        '#ff6384', // Pink for insects
        '#36a2eb', // Blue for plants
        '#ffcd56', // Yellow for fish
        '#4bc0c0', // Teal for birds
        '#9966ff', // Purple for mammals
        '#ff9f40', // Orange for reptiles
        '#c9cbcf'  // Gray for amphibians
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
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return context.label + ': ' + context.parsed.toLocaleString() + ' species (' + percentage + '%)';
          }
        }
      }
    }
  }
});

// Natural Resources Chart - Global Resource Utilization
const resourcesCtx = document.getElementById('resourcesChart').getContext('2d');
new Chart(resourcesCtx, {
  type: 'doughnut',
  data: {
    labels: ['Fossil Fuels (Non-renewable)', 'Renewable Energy', 'Minerals & Metals', 'Biomass', 'Nuclear'],
    datasets: [{
      label: 'Global Energy Mix (%)',
      data: [35, 29, 20, 12, 4],
      backgroundColor: [
        '#ef5350', // Red for fossil fuels
        '#66bb6a', // Green for renewables
        '#42a5f5', // Blue for minerals
        '#ffa726', // Orange for biomass
        '#ab47bc'  // Purple for nuclear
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
            return context.label + ': ' + context.parsed + '% of global energy mix';
          }
        }
      }
    }
  }
});

// Climate Change Chart - Global Temperature Anomalies
const climateCtx = document.getElementById('climateChart').getContext('2d');
new Chart(climateCtx, {
  type: 'line',
  data: {
    labels: ['1880', '1900', '1920', '1940', '1960', '1980', '2000', '2020', '2024'],
    datasets: [{
      label: 'Global Temperature Anomaly (°C)',
      data: [-0.2, -0.1, -0.05, 0.1, 0.0, 0.2, 0.4, 0.9, 1.1],
      borderColor: '#ff6384',
      backgroundColor: 'rgba(255, 99, 132, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4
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
            return 'Temperature: ' + context.parsed.y + '°C above pre-industrial average';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: 'Temperature Anomaly (°C)'
        },
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      },
      x: {
        title: {
          display: true,
          text: 'Year'
        },
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      }
    }
  }
});

// Water Stress Chart - Global Water Scarcity
const waterCtx = document.getElementById('waterChart').getContext('2d');
new Chart(waterCtx, {
  type: 'bar',
  data: {
    labels: ['Low Stress', 'Low-Medium Stress', 'Medium-High Stress', 'High Stress', 'Extremely High Stress'],
    datasets: [{
      label: 'Population Affected (Millions)',
      data: [2800, 1800, 1200, 800, 600],
      backgroundColor: [
        '#66bb6a', // Green for low stress
        '#ffa726', // Orange for medium stress
        '#ff9800', // Dark orange for high stress
        '#f57c00', // Darker orange for very high stress
        '#d84315'  // Red for extremely high stress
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
            return context.parsed.y.toLocaleString() + ' million people affected';
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Population (Millions)'
        }
      }
    }
  }
});

// Add interactive features
document.addEventListener('DOMContentLoaded', function() {
  // Add animation to stats preview
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    stat.style.opacity = '0';
    stat.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      stat.style.transition = 'all 0.8s ease';
      stat.style.opacity = '1';
      stat.style.transform = 'translateY(0)';
    }, 500);
  });

  // Add scroll animations to sections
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

  // Observe all sections for animation
  document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
  });
});

// Add data update functionality
function updateChartData(chartId, newData) {
  const chart = Chart.getChart(chartId);
  if (chart) {
    chart.data.datasets[0].data = newData;
    chart.update();
  }
}

// Export chart data functionality
function exportChartData(chartId) {
  const chart = Chart.getChart(chartId);
  if (chart) {
    const data = {
      labels: chart.data.labels,
      datasets: chart.data.datasets.map(dataset => ({
        label: dataset.label,
        data: dataset.data
      }))
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${chartId}_data.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  }
}
