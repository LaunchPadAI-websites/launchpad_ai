# LaunchPad AI - Company Website

**Affordable websites, created by AI, powered by kids**

This repository contains the LaunchPad AI company website - showcasing our services, portfolio, and providing a way for potential clients to request custom websites.

## About LaunchPad AI

LaunchPad AI creates professional, custom websites for small businesses starting at just $100. We're a business run by entrepreneurial kids, using AI and modern development techniques to deliver quality websites with quick turnaround times.

### What We Offer
- Custom website development
- Website modernization
- Mobile-friendly responsive design
- SEO optimization
- Email forms and dynamic content
- Google Sheets integration
- Serverless architecture
- Netlify hosting
- No subscription fees
- Customers own all rights to their websites

## Repository Structure

```
launchpad_ai/
├── website/           # Main company website
│   ├── index.html    # Home page
│   ├── create-website.html  # Request form page
│   ├── portfolio.html       # Portfolio showcase
│   ├── css/          # Stylesheets
│   │   └── styles.css
│   └── js/           # JavaScript
│       └── main.js
├── guides/           # Customer guides and templates
│   ├── invoice-template.md
│   ├── hosting-instructions.md
│   └── website-specification-guide.md
├── documents/        # Company documentation
└── .claude/          # Project context for Claude
```

## Features

### Website Features
- **Home Page**: Complete overview of services and value proposition
- **Create Website Page**: Interactive form for customer requests
- **Portfolio Page**: Showcase of completed projects (Google Sheets integration)
- **Responsive Design**: Mobile-first, works on all devices
- **SEO Optimized**: Meta tags, semantic HTML, searchable content
- **Modern UI**: Clean, professional design with smooth interactions

### Technical Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Hosting**: Netlify
- **Version Control**: GitHub
- **Dynamic Content**: Google Sheets integration
- **Forms**: Email forms with validation
- **Architecture**: Serverless, static site

## Getting Started

### Local Development

1. Clone this repository:
   ```bash
   git clone https://github.com/LaunchPadAI-websites/launchpad_ai.git
   cd launchpad_ai
   ```

2. Open the website locally:
   ```bash
   cd website
   # Use any local server, for example:
   python -m http.server 8000
   # or
   npx serve
   ```

3. Visit `http://localhost:8000` in your browser

### Deployment to Netlify

1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Configure build settings:
   - Build command: (leave empty)
   - Publish directory: `website`
4. Deploy!

Alternatively, use Netlify CLI:
```bash
npm install -g netlify-cli
cd website
netlify deploy
```

## Customization

### Updating Portfolio Content

The portfolio is designed to load from Google Sheets. To set up:

1. Create a Google Sheet with columns: `title`, `description`, `url`, `category`
2. Publish the sheet to the web
3. Use a service like [SheetDB](https://sheetdb.io/) or Google Sheets API
4. Update the `SHEET_URL` variable in `website/js/main.js`

### Changing Colors and Branding

Edit the CSS variables in `website/css/styles.css`:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #0ea5e9;
  --accent-color: #8b5cf6;
  /* ... */
}
```

### Adding New Pages

1. Create a new HTML file in the `website/` directory
2. Use existing pages as templates
3. Update navigation in all pages to include the new page
4. Maintain consistent header/footer structure

## Customer Guides

This repository includes helpful guides for customers:

- **Invoice Template**: `guides/invoice-template.md`
- **Hosting Instructions**: `guides/hosting-instructions.md`
- **Website Specification Guide**: `guides/website-specification-guide.md`

## Contact

- **GitHub Organization**: https://github.com/LaunchPadAI-websites
- **Email**: Use the contact form on our website
- **Pricing**: Starting at $100, no subscription

## License

This website and code are proprietary to LaunchPad AI. For websites we build for customers, they own all rights to their specific website code.

## Contributing

This is the company website for LaunchPad AI. If you're interested in working with us or have suggestions, please use the contact form on our website!

---

Built with ❤️ by entrepreneurial kids at LaunchPad AI
