# S.Sofiyullah Travel & Tours Agency Ltd.

Official landing page for **S.Sofiyullah Travel & Tours Agency Ltd.**, an IATA & NANTA accredited travel agency based in Surulere, Lagos, Nigeria.

## Services Highlighted
- Worldwide flight ticketing
- Visa assistance
- Hajj & Umrah instalment packages
- Custom clearing
- Automobile & car sales

## Tech Stack
- **HTML5** with modular section partials loaded dynamically via `data-include`
- **Tailwind CSS** (CDN) + custom styles in `css/style.css`
- **Vanilla JavaScript** (`js/main.js`)
- **Schema.org JSON-LD** structured data (`data/schema.json`)
- **Google Fonts** (`Inter`, `Playfair Display`) & **Font Awesome**

## Project Structure
```text
├── index.html          # Main entry point
├── sections/           # Modular HTML partials (header, hero, services, process, about, faq, cta, contact, footer)
├── css/style.css       # Custom styles
├── js/main.js          # Section loader and interactive behaviors
├── data/schema.json    # Structured data for SEO
└── images/             # Brand assets, favicons, and service imagery
```

## Running Locally
Because `js/main.js` loads HTML partials and JSON data via `fetch`, serve the project over a local HTTP server rather than opening `index.html` directly via `file://`:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
