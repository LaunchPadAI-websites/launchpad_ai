// LaunchPad AI - Main JavaScript

// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(event) {
    if (!event.target.closest('nav')) {
      navLinks?.classList.remove('active');
    }
  });
});

// Form Submission Handler
function handleFormSubmit(event) {
  event.preventDefault();

  const form = event.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  // Show loading state
  const submitButton = form.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = 'Sending...';
  submitButton.disabled = true;

  // In production, this would send to your backend/email service
  // For now, we'll just show a success message
  setTimeout(() => {
    alert('Thank you for your request! We will contact you soon via email to discuss your website needs.');
    form.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }, 1000);

  // Log the data (in production, remove this)
  console.log('Form submission:', data);
}

// Google Sheets Integration for Portfolio
async function loadPortfolio() {
  const portfolioGrid = document.getElementById('portfolio-grid');

  if (!portfolioGrid) return;

  // Show loading state
  portfolioGrid.innerHTML = '<div class="loading">Loading portfolio...</div>';

  try {
    // Replace this URL with your actual Google Sheets API endpoint
    // You'll need to set up a Google Sheets API or use a service like SheetDB
    const SHEET_URL = 'YOUR_GOOGLE_SHEETS_API_URL';

    // For demo purposes, using sample data
    // In production, uncomment the fetch line below
    // const response = await fetch(SHEET_URL);
    // const data = await response.json();

    // Sample portfolio data
    const portfolioItems = [
      {
        title: 'Local Coffee Shop',
        description: 'Modern website for a neighborhood coffee shop with online menu and ordering system.',
        url: '#',
        category: 'Restaurant'
      },
      {
        title: 'Fitness Studio',
        description: 'Clean, mobile-friendly site with class schedules and membership sign-up.',
        url: '#',
        category: 'Health & Fitness'
      },
      {
        title: 'Real Estate Agent',
        description: 'Professional portfolio site showcasing property listings with search functionality.',
        url: '#',
        category: 'Real Estate'
      }
    ];

    // Clear loading message
    portfolioGrid.innerHTML = '';

    // Render portfolio items
    if (portfolioItems.length === 0) {
      portfolioGrid.innerHTML = '<p class="loading">No portfolio items available yet.</p>';
      return;
    }

    portfolioItems.forEach(item => {
      const portfolioItem = createPortfolioItem(item);
      portfolioGrid.appendChild(portfolioItem);
    });

  } catch (error) {
    console.error('Error loading portfolio:', error);
    portfolioGrid.innerHTML = '<div class="loading">Error loading portfolio. Please try again later.</div>';
  }
}

// Create portfolio item element
function createPortfolioItem(item) {
  const div = document.createElement('div');
  div.className = 'portfolio-item';

  div.innerHTML = `
    <div class="portfolio-image">
      <span>${item.category || 'Website'}</span>
    </div>
    <div class="portfolio-content">
      <h3>${item.title}</h3>
      <p>${item.description}</p>
      ${item.url ? `<a href="${item.url}" class="portfolio-link" target="_blank">View Website →</a>` : ''}
    </div>
  `;

  return div;
}

// Initialize portfolio on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadPortfolio);
} else {
  loadPortfolio();
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});
