/**
 * S.Sofiyullah Travel & Tours Agency Ltd.
 * Main JavaScript Application Script with Dynamic Modular Section Loader
 */

document.documentElement.classList.add('js');

// Global WhatsApp Number Configuration
const WA_NUMBER = '2348037710765';

// Helper Selector Functions
const $ = (selector) => document.querySelectorAll(selector);
const $1 = (selector) => document.querySelector(selector);

// Fallback Section Templates (Enables instant rendering even on file:// protocol without a local server)
const SECTION_FALLBACKS = {
  "sections/header.html": "<!-- STICKY HEADER NAVIGATION -->\n<header class=\"sticky top-0 z-40 bg-offwhite/95 backdrop-blur-md border-b border-bordergray transition-all w-full\">\n    <nav aria-label=\"Main Navigation\" class=\"w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4\">\n        <!-- Brand Logo (Pinned to left edge) -->\n        <a href=\"#home\" class=\"flex items-center gap-2.5 sm:gap-3 flex-shrink-0\" aria-label=\"S.Sofiyullah Travel & Tours home\">\n            <img src=\"images/logo.png\" alt=\"S.Sofiyullah Travel &amp; Tours Logo\" width=\"44\" height=\"38\" class=\"h-9 sm:h-11 w-auto object-contain hover:scale-105 transition-transform\">\n            <div class=\"flex flex-col\">\n                <span class=\"fh font-bold text-base sm:text-xl leading-none tracking-tight\">S.Sofiyullah</span>\n                <span class=\"text-[9px] sm:text-[10px] tracking-wider uppercase text-dark/60 font-medium mt-0.5 sm:mt-1 truncate max-w-[150px] xs:max-w-none\">Travel &amp; Tours Agency Ltd</span>\n            </div>\n        </a>\n\n        <!-- Desktop Nav Links (Evenly spaced spanning towards edges) -->\n        <div class=\"hidden md:flex flex-1 items-center justify-evenly text-sm font-medium text-dark/70 px-4 lg:px-8\">\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#home\">Home</a>\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#services\">Services</a>\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#process\">How It Works</a>\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#about\">Why Us</a>\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#faq\">FAQ</a>\n            <a class=\"nl py-1 hover:text-dark transition-colors\" href=\"#contact\">Contact</a>\n        </div>\n\n        <!-- Header Action Button (Pinned to right edge) -->\n        <div class=\"flex items-center gap-2 sm:gap-3 flex-shrink-0\">\n            <a data-wa=\"Hello, I would like to make an inquiry.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"hidden sm:inline-flex px-5 py-2.5 rounded-full bg-dark text-white text-xs font-semibold hover:bg-neutral-800 transition-colors items-center gap-2 shadow-sm\">\n                <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                <span>Chat on WhatsApp</span>\n            </a>\n            <!-- Mobile Menu Toggle Button -->\n            <button id=\"mb\" type=\"button\" class=\"md:hidden w-11 h-11 rounded-xl border border-bordergray bg-white text-dark shadow-xs hover:bg-neutral-100 active:scale-95 transition-all flex items-center justify-center cursor-pointer\" aria-label=\"Open mobile navigation menu\" aria-expanded=\"false\" aria-controls=\"mm-drawer\">\n                <i class=\"fa-solid fa-bars text-xl\" id=\"mi\"></i>\n            </button>\n        </div>\n    </nav>\n</header>\n\n<!-- Mobile Navigation Backdrop Overlay -->\n<div id=\"mm-backdrop\" class=\"mobile-nav-backdrop md:hidden\" aria-hidden=\"true\"></div>\n\n<!-- Mobile Navigation Slide-Over Drawer -->\n<aside id=\"mm-drawer\" class=\"mobile-nav-drawer md:hidden\" aria-label=\"Mobile Navigation Drawer\" aria-hidden=\"true\" role=\"dialog\">\n    <!-- Drawer Top Header -->\n    <div class=\"p-5 border-b border-bordergray flex items-center justify-between bg-offwhite/50\">\n        <a href=\"#home\" class=\"flex items-center gap-2.5 ml\" aria-label=\"S.Sofiyullah Home\">\n            <img src=\"images/logo.png\" alt=\"S.Sofiyullah Logo\" class=\"h-8 w-auto object-contain\">\n            <div class=\"flex flex-col\">\n                <span class=\"fh font-bold text-base leading-none\">S.Sofiyullah</span>\n                <span class=\"text-[9px] uppercase tracking-wider text-dark/60 font-medium mt-0.5\">Travel &amp; Tours</span>\n            </div>\n        </a>\n        <button id=\"mm-close\" type=\"button\" class=\"w-10 h-10 rounded-xl border border-bordergray bg-white text-dark flex items-center justify-center hover:bg-neutral-100 active:scale-90 transition-all cursor-pointer shadow-xs\" aria-label=\"Close navigation menu\">\n            <i class=\"fa-solid fa-xmark text-lg\"></i>\n        </button>\n    </div>\n\n    <!-- Drawer Navigation Links -->\n    <div class=\"p-5 space-y-1.5 flex-1 overflow-y-auto\">\n        <a href=\"#home\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-house text-dark/40 w-5 text-center\"></i>\n            <span>Home</span>\n        </a>\n        <a href=\"#services\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-briefcase text-dark/40 w-5 text-center\"></i>\n            <span>Our Services</span>\n        </a>\n        <a href=\"#process\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-list-check text-dark/40 w-5 text-center\"></i>\n            <span>How It Works</span>\n        </a>\n        <a href=\"#about\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-shield-halved text-dark/40 w-5 text-center\"></i>\n            <span>Why Choose Us</span>\n        </a>\n        <a href=\"#faq\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-circle-question text-dark/40 w-5 text-center\"></i>\n            <span>Frequently Asked</span>\n        </a>\n        <a href=\"#contact\" class=\"mobile-nav-item ml flex items-center gap-3.5 px-4 py-3.5 rounded-xl hover:bg-offwhite text-dark/90 hover:text-dark text-base font-medium transition-colors\">\n            <i class=\"fa-solid fa-map-location-dot text-dark/40 w-5 text-center\"></i>\n            <span>Contact &amp; Offices</span>\n        </a>\n\n        <!-- Fast Contact Card -->\n        <div class=\"mt-6 pt-5 border-t border-bordergray space-y-2.5 text-xs text-dark/70\">\n            <p class=\"font-semibold text-dark text-xs uppercase tracking-wider\">Fast Support Desk</p>\n            <p class=\"flex items-center gap-2\">\n                <i class=\"fa-brands fa-whatsapp text-green-600 text-sm\"></i>\n                <a href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"hover:text-dark font-medium\">+234 803 771 0765 <span class=\"text-[10px] text-dark/60\">(Main WhatsApp)</span></a>\n            </p>\n            <p class=\"flex items-center gap-2\">\n                <i class=\"fa-solid fa-phone text-dark/50\"></i>\n                <a href=\"tel:+2347040657560\" class=\"hover:text-dark font-medium\">+234 704 065 7560</a>\n            </p>\n            <p class=\"flex items-center gap-2\">\n                <i class=\"fa-solid fa-phone text-dark/50\"></i>\n                <a href=\"tel:+2348070810724\" class=\"hover:text-dark font-medium\">+234 807 081 0724</a>\n            </p>\n            <p class=\"flex items-center gap-2 pt-1 text-[11px]\">\n                <i class=\"fa-solid fa-location-dot text-dark/50\"></i>\n                <span>Ojuelegba, Surulere, Lagos</span>\n            </p>\n        </div>\n    </div>\n\n    <!-- Drawer Footer Actions -->\n    <div class=\"p-5 border-t border-bordergray bg-offwhite/50 space-y-3\">\n        <a data-wa=\"Hello, I would like to chat with S.Sofiyullah Travel & Tours.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-4 rounded-xl bg-[#16a34a] hover:bg-[#15803d] active:scale-98 text-white font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2.5\">\n            <i class=\"fa-brands fa-whatsapp text-lg text-white\"></i>\n            <span>Chat on WhatsApp</span>\n        </a>\n        <p class=\"text-[10px] text-center text-dark/50 font-light\">\n            RC 7080238 &bull; IATA &amp; NANTA Accredited\n        </p>\n    </div>\n</aside>\n",
  "sections/hero.html": "<!-- HERO SECTION: 4 Background Slides with Manual Switch Controls, Centered Layout, & Category Strip -->\n<section id=\"home\" class=\"hero-bg min-h-[100vh] sm:min-h-[108vh] flex items-center justify-center pt-24 pb-44 sm:pb-48 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden\">\n    <!-- 4 Offline Background Slides -->\n    <div class=\"slide on\" style=\"background-image:url('images/hero-port.jpg')\" role=\"img\" aria-label=\"Port shipping logistics and vehicle clearance\"></div>\n    <div class=\"slide\" style=\"background-image:url('images/hero-makkah.jpg')\" role=\"img\" aria-label=\"Holy Makkah Kaaba and Haram Pilgrimage\"></div>\n    <div class=\"slide\" style=\"background-image:url('images/hero-madinah.jpg')\" role=\"img\" aria-label=\"Masjid an-Nabawi in Madinah\"></div>\n    <div class=\"slide\" style=\"background-image:url('images/hero-port-aerial.jpg')\" role=\"img\" aria-label=\"Aerial view of maritime cargo port and container vessels\"></div>\n\n    <!-- Centered Hero Content Block (Matching Reference Image Hierarchy) -->\n    <div class=\"max-w-4xl mx-auto w-full relative z-10 text-center space-y-6\">\n        <!-- Eyebrow Subheading -->\n        <p class=\"hl text-xl sm:text-2xl md:text-3xl font-medium text-white/95 tracking-normal drop-shadow\" style=\"--d:.1s\">\n            Your Journey &amp; Shipments Deserve\n        </p>\n\n        <!-- Main Title -->\n        <h1 class=\"hl text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] drop-shadow-md\" style=\"--d:.25s\">\n            Seamless Travel &amp; Port Logistics\n        </h1>\n\n        <!-- Centered Descriptive Subtext -->\n        <p class=\"hl text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto font-normal leading-relaxed drop-shadow\" style=\"--d:.4s\">\n            Let our accredited Lagos agency handle your worldwide flight ticketing, flexible Hajj &amp; Umrah instalment plans, licensed custom clearing for cargo, and verified automobile and car sales.\n        </p>\n\n        <!-- Centered CTA Buttons (Vibrant Green \"View Our Services\" + WhatsApp) -->\n        <div class=\"hl flex flex-wrap items-center justify-center gap-4 pt-3\" style=\"--d:.55s\">\n            <a href=\"#services\" class=\"px-8 sm:px-10 py-3.5 sm:py-4 rounded-lg bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-2.5\">\n                <span>View Our Services</span>\n                <i class=\"fa-solid fa-arrow-down text-xs\"></i>\n            </a>\n            <a data-wa=\"Hello, I am interested in your services. Please send me a quote.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"px-7 sm:px-8 py-3.5 sm:py-4 rounded-lg bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all backdrop-blur-sm flex items-center justify-center gap-2\">\n                <span>Chat on WhatsApp</span>\n                <i class=\"fa-brands fa-whatsapp text-green-400 text-sm\"></i>\n            </a>\n        </div>\n    </div>\n\n    <!-- Manual Image Carousel Switch Controls (Arrows on Right Edge) - Hidden on Mobile, Shown on Desktop -->\n    <div class=\"hidden md:flex flex-col gap-2 absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30\" aria-label=\"Manual hero image controls\">\n        <button id=\"heroNext\" type=\"button\" class=\"w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#16a34a] hover:bg-[#15803d] active:scale-90 text-white flex items-center justify-center shadow-2xl transition-all cursor-pointer border border-white/20\" title=\"Next hero image\" aria-label=\"Next hero image\">\n            <i class=\"fa-solid fa-chevron-right text-sm\"></i>\n        </button>\n        <button id=\"heroPrev\" type=\"button\" class=\"w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#16a34a] hover:bg-[#15803d] active:scale-90 text-white flex items-center justify-center shadow-2xl transition-all cursor-pointer border border-white/20\" title=\"Previous hero image\" aria-label=\"Previous hero image\">\n            <i class=\"fa-solid fa-chevron-left text-sm\"></i>\n        </button>\n    </div>\n\n    <!-- Bottom Categories Bar & 4 Slide Dots (Generous Bottom Spacing from Next Section) -->\n    <div class=\"absolute bottom-8 sm:bottom-10 left-0 right-0 z-20 flex flex-col items-center gap-3.5 px-4 w-full\">\n        <!-- Quick Category Strip -->\n        <div class=\"flex flex-wrap justify-center items-center gap-x-3.5 sm:gap-x-7 gap-y-2 px-4 sm:px-7 py-2.5 rounded-2xl sm:rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-[11px] sm:text-xs text-white/95 shadow-xl max-w-full\">\n            <a href=\"#services\" class=\"flex items-center gap-1.5 sm:gap-2 hover:text-green-400 transition-colors pb-0.5 border-b-2 border-green-500 font-medium whitespace-nowrap\">\n                <span>Flights &amp; Visas</span>\n                <i class=\"fa-solid fa-plane-departure text-[10px] sm:text-xs\"></i>\n            </a>\n            <span class=\"text-white/30 hidden sm:inline\">|</span>\n            <a href=\"#services\" class=\"flex items-center gap-1.5 sm:gap-2 hover:text-green-400 transition-colors pb-0.5 border-b-2 border-transparent hover:border-green-400 font-medium whitespace-nowrap\">\n                <span>Hajj &amp; Umrah</span>\n                <i class=\"fa-solid fa-kaaba text-[10px] sm:text-xs\"></i>\n            </a>\n            <span class=\"text-white/30 hidden sm:inline\">|</span>\n            <a href=\"#services\" class=\"flex items-center gap-1.5 sm:gap-2 hover:text-green-400 transition-colors pb-0.5 border-b-2 border-transparent hover:border-green-400 font-medium whitespace-nowrap\">\n                <span>Custom Clearing</span>\n                <i class=\"fa-solid fa-ship text-[10px] sm:text-xs\"></i>\n            </a>\n            <span class=\"text-white/30 hidden sm:inline\">|</span>\n            <a href=\"#services\" class=\"flex items-center gap-1.5 sm:gap-2 hover:text-green-400 transition-colors pb-0.5 border-b-2 border-transparent hover:border-green-400 font-medium whitespace-nowrap\">\n                <span>Automobile &amp; Car Sales</span>\n                <i class=\"fa-solid fa-car text-[10px] sm:text-xs\"></i>\n            </a>\n        </div>\n\n        <!-- 4 Slide Indicators -->\n        <div class=\"flex justify-center gap-2\" role=\"tablist\" aria-label=\"Hero background images\">\n            <button class=\"dot on\" aria-label=\"Show slide 1\"></button>\n            <button class=\"dot\" aria-label=\"Show slide 2\"></button>\n            <button class=\"dot\" aria-label=\"Show slide 3\"></button>\n            <button class=\"dot\" aria-label=\"Show slide 4\"></button>\n        </div>\n    </div>\n</section>\n",
  "sections/services.html": "<!-- SERVICES SECTION: 6 Granular Offerings with Detailed Feature Checklists -->\n<section id=\"services\" class=\"pt-24 sm:pt-32 pb-20 sm:pb-24 bg-white border-b border-bordergray\" aria-labelledby=\"sv\">\n    <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">\n        \n        <div class=\"rv text-center mb-16 space-y-4\">\n            <h2 id=\"sv\" class=\"fh text-3xl sm:text-5xl font-normal text-dark\">Our Professional Services</h2>\n            <div class=\"flex items-center justify-center gap-3\" aria-hidden=\"true\">\n                <span class=\"w-16 h-px bg-dark/30\"></span>\n                <span class=\"w-2 h-2 rounded-full bg-dark\"></span>\n                <span class=\"w-16 h-px bg-dark/30\"></span>\n            </div>\n            <p class=\"text-sm text-dark/70 max-w-2xl mx-auto font-light leading-relaxed\">\n                From sacred pilgrimages and flight ticketing to maritime customs clearance and vehicle imports, every service starts with transparent pricing and dedicated support.\n            </p>\n        </div>\n\n        <div class=\"grid sm:grid-cols-2 lg:grid-cols-3 gap-8\">\n            \n            <!-- SERVICE CARD 1: UMRAH PACKAGES -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-umrah.jpg\" alt=\"Makkah Royal Clock Tower beside the Haram\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Umrah Packages</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">Sacred journey with full visa, accommodation &amp; ziyarah</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Experience spiritual serenity with our seamlessly coordinated Umrah pilgrimage packages.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Prompt Umrah Visa Processing &amp; Direct Flights</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Hotel Accommodation Close to the Haram</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Ground Transport &amp; Guided Ziyarah Tours</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Experienced Multilingual Spiritual Guides</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Flexible Monthly Instalment Payment Plans</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I want to inquire about your Umrah packages and the instalment plan.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Ask about Umrah</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n            <!-- SERVICE CARD 2: HAJJ PACKAGES -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0.1s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-hajj.jpg\" alt=\"Masjid an-Nabawi green dome in Madinah\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Hajj Packages</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">Guided pilgrimage with premium camps and logistics</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Complete spiritual guidance for the holy pilgrimage with comfortable tents and VIP transport.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Official NAHCON &amp; Saudi Portal Registration</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Air-Conditioned Tents in Mina &amp; Arafat</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Daily Meals &amp; High-Standard Ground Transit</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Pre-Hajj Educational Seminars &amp; Medical Guidance</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Structured Early-Bird Instalment Savings Scheme</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I want to inquire about your Hajj pilgrimage package and payment schedule.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Ask about Hajj</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n            <!-- SERVICE CARD 3: FLIGHT TICKETS & RESERVATIONS -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0.2s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-flights.jpg\" alt=\"Commercial airplane flight in the sky\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Flight Tickets &amp; Reservation</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">IATA &amp; NANTA accredited ticketing</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Competitive airfares for domestic and international airlines with prompt seat reservations.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Certified IATA &amp; NANTA Direct Issuance</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Route Comparisons for Lowest Cost &amp; Short Layovers</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Economy, Premium Economy &amp; Business Class Deals</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Corporate Accounts &amp; Family Group Bookings</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> 24/7 Support for Rescheduling &amp; Cancellations</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I need a flight ticket quote. Here are my travel dates and destination:\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Book Flight Tickets</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n            <!-- SERVICE CARD 4: VISA ASSISTANCE -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0.3s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-visa.jpg\" alt=\"Passports and international travel documentation\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Visa Assistance</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">Professional documentation &amp; embassy advisory</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Expert guidance on visa applications, supporting documents, and embassy appointments worldwide.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Tourist, Student, Business &amp; Family Visas</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> UK, USA, Canada, Schengen, UAE &amp; Saudi Arabia</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Application Review &amp; Document Verification</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Embassy Appointment Scheduling &amp; Mock Interview</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Up-to-Date Immigration Policy Guidance</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I need visa assistance for my upcoming travel. Destination:\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Get Visa Guidance</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n            <!-- SERVICE CARD 5: CUSTOM CLEARING -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0.4s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-clearing.jpg\" alt=\"Custom clearing operations and container freight shipping\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Custom Clearing</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">Licensed clearing &amp; freight forwarding</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Fast terminal documentation, tariff assessments, and customs clearance for containers, machinery, and vehicles handled directly by our on-site team.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Dedicated Licensed Customs Clearing &amp; Forwarding</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Full Container Load (FCL) &amp; Groupage Cargo</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Form M, Bill of Lading &amp; PAAR Processing</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Rapid Terminal Clearance to Prevent Demurrage</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Safe Cargo Handover &amp; Inland Haulage Delivery</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I need help with custom clearing for cargo or containers. Details:\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Ask about Custom Clearing</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n            <!-- SERVICE CARD 6: AUTOMOBILE AND CAR SALES -->\n            <article class=\"group rv bg-offwhite rounded-3xl border border-bordergray overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6\" style=\"--d:0.5s\">\n                <div>\n                    <div class=\"h-60 rounded-2xl overflow-hidden mb-6 bg-neutral-200\">\n                        <img src=\"images/service-cars.jpg\" alt=\"Automobile and car sales - brand new and certified pre-owned vehicles\" width=\"900\" height=\"600\" loading=\"lazy\" class=\"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105\">\n                    </div>\n\n                    <h3 class=\"fh text-2xl font-bold text-dark mb-1\">Automobile and Car Sales</h3>\n                    <p class=\"text-xs font-semibold text-dark/80 mb-2\">Brand new &amp; certified pre-owned vehicles with authentic customs documentation</p>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed mb-6\">\n                        Direct vehicle importation, RoRo terminal clearance, and certified brand new and foreign-used automobile sales.\n                    </p>\n\n                    <div class=\"space-y-2.5 mb-8 text-xs text-dark/80 font-medium\">\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Direct Vehicle Imports from USA, Canada &amp; Worldwide</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> 100% Genuine Customs Duty Paid with Verifiable Documents</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Brand New &amp; Verified Clean Pre-Owned Cars</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Roll-on/Roll-off (RoRo) Port Clearance Service</p>\n                        <p class=\"flex items-center gap-2\"><i class=\"fa-solid fa-check text-dark text-[10px]\"></i> Direct Handover in Lagos or Nationwide Delivery</p>\n                    </div>\n                </div>\n\n                <a data-wa=\"Hello, I am interested in automobile and car sales.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full py-3.5 rounded-2xl bg-dark hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase text-center transition-colors flex items-center justify-center gap-2\">\n                    <span>Inquire About Automobile &amp; Car Sales</span>\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-400\"></i>\n                </a>\n            </article>\n\n        </div>\n\n    </div>\n</section>\n\n",
  "sections/process.html": "<!-- PROCESS SECTION: 4 Simple Steps to Book -->\n<section id=\"process\" class=\"py-24 bg-offwhite border-b border-bordergray\" aria-labelledby=\"pr\">\n    <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8\">\n        <div class=\"rv text-center mb-16 space-y-4\">\n            <h2 id=\"pr\" class=\"fh text-3xl sm:text-5xl font-normal text-dark\">How to Book With Us in Four Steps</h2>\n            <p class=\"text-sm text-dark/70 max-w-xl mx-auto font-light leading-relaxed\">\n                A seamless, transparent journey from initial inquiry to ticket delivery or cargo release.\n            </p>\n        </div>\n\n        <ol class=\"grid sm:grid-cols-2 lg:grid-cols-4 gap-6\">\n            <li class=\"rv bg-white rounded-3xl p-7 border border-bordergray shadow-sm hover:shadow-md transition-shadow\" style=\"--d:0s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark/20 block mb-4\">01</span>\n                <h3 class=\"fh text-xl font-bold mb-2\">Message Us</h3>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed\">\n                    Click any WhatsApp button or call <strong class=\"text-dark font-medium\">+234 803 771 0765</strong> with your travel destination, pilgrimage dates, or cargo details.\n                </p>\n            </li>\n            <li class=\"rv bg-white rounded-3xl p-7 border border-bordergray shadow-sm hover:shadow-md transition-shadow\" style=\"--d:.1s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark/20 block mb-4\">02</span>\n                <h3 class=\"fh text-xl font-bold mb-2\">Get a Clear Quote</h3>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed\">\n                    We review airline routes, hotel options, or port customs tariffs and provide an itemized, no-hidden-cost quote.\n                </p>\n            </li>\n            <li class=\"rv bg-white rounded-3xl p-7 border border-bordergray shadow-sm hover:shadow-md transition-shadow\" style=\"--d:.2s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark/20 block mb-4\">03</span>\n                <h3 class=\"fh text-xl font-bold mb-2\">Confirm and Pay</h3>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed\">\n                    Pay securely to our corporate account. For Hajj and Umrah pilgrims, flexible monthly instalment plans are available.\n                </p>\n            </li>\n            <li class=\"rv bg-white rounded-3xl p-7 border border-bordergray shadow-sm hover:shadow-md transition-shadow\" style=\"--d:.3s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark/20 block mb-4\">04</span>\n                <h3 class=\"fh text-xl font-bold mb-2\">Travel or Collect</h3>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed\">\n                    Receive your verified electronic ticket and visa pack, or take delivery of your cleared vehicle or cargo container right on schedule.\n                </p>\n            </li>\n        </ol>\n    </div>\n</section>\n\n",
  "sections/about.html": "<!-- ABOUT / WHY US SECTION: Merged Editorial Quote + Animated Counters + 6 Trust Pillars -->\n<section id=\"about\" class=\"py-24 bg-white border-b border-bordergray\" aria-labelledby=\"ab\">\n    <div class=\"max-w-5xl mx-auto px-4 sm:px-6 space-y-16\">\n        \n        <div class=\"rv text-center space-y-6\">\n            <p class=\"fh text-2xl sm:text-4xl text-dark leading-relaxed font-normal\">\n                S.Sofiyullah Travel &amp; Tours Agency Ltd is a fully registered Nigerian agency specializing in\n                <span class=\"inline-flex items-center px-3 py-1 mx-1 rounded-xl bg-offwhite border border-bordergray text-xs sm:text-sm font-semibold text-dark shadow-sm\">\n                    <i class=\"fa-solid fa-plane-departure text-dark mr-1.5\"></i> Global Travel &amp; Logistics\n                </span>\n                spanning worldwide ticketing, Hajj &amp; Umrah pilgrimages with flexible installment plans, and licensed custom clearing.\n            </p>\n        </div>\n\n        <!-- Animated Stat Counters -->\n        <div class=\"grid grid-cols-1 sm:grid-cols-3 gap-8 text-center border-y border-bordergray py-10\">\n            <div class=\"rv space-y-1\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark block\">\n                    <span class=\"cnt\" data-to=\"98\">0</span>%\n                </span>\n                <span class=\"text-xs text-dark/60 font-medium tracking-wide\">Client Satisfaction Rate</span>\n            </div>\n            <div class=\"rv space-y-1\" style=\"--d:.1s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark block\">\n                    <span class=\"cnt\" data-to=\"1000\">0</span>+\n                </span>\n                <span class=\"text-xs text-dark/60 font-medium tracking-wide\">Shipments Cleared &amp; Pilgrims Guided</span>\n            </div>\n            <div class=\"rv space-y-1\" style=\"--d:.2s\">\n                <span class=\"fh text-4xl sm:text-5xl font-bold text-dark block flex items-center justify-center gap-1\">\n                    5<i class=\"fa-solid fa-star text-amber-500 text-2xl\"></i>\n                </span>\n                <span class=\"text-xs text-dark/60 font-medium tracking-wide\">Verified Customer Review Rating</span>\n            </div>\n        </div>\n\n        <!-- 6 Trust Feature Grid -->\n        <div class=\"grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-sm\">\n            <div class=\"rv flex gap-4\" data-a=\"left\" style=\"--d:0s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-solid fa-certificate\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">IATA &amp; NANTA Accredited</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Recognized by global airline and travel authorities for legitimate direct booking.</p>\n                </div>\n            </div>\n            <div class=\"rv flex gap-4\" style=\"--d:.1s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-solid fa-wallet\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">Instalment Payment Plans</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Spread your Hajj or Umrah package payments comfortably before departure.</p>\n                </div>\n            </div>\n            <div class=\"rv flex gap-4\" data-a=\"right\" style=\"--d:.2s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-solid fa-anchor\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">On-Site at Apapa Port</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Dedicated customs clearing office at 24 Burma Road, Apapa for rapid port operations.</p>\n                </div>\n            </div>\n            <div class=\"rv flex gap-4\" data-a=\"left\" style=\"--d:0s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-brands fa-whatsapp\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">Fast WhatsApp Replies</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Connect directly on +234 803 771 0765 without endless automated menus.</p>\n                </div>\n            </div>\n            <div class=\"rv flex gap-4\" style=\"--d:.1s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-solid fa-globe\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">Worldwide Reach</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Airline ticketing across all continents, alongside Saudi pilgrimages and US car imports.</p>\n                </div>\n            </div>\n            <div class=\"rv flex gap-4\" data-a=\"right\" style=\"--d:.2s\">\n                <div class=\"w-10 h-10 rounded-2xl bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                    <i class=\"fa-solid fa-file-shield\"></i>\n                </div>\n                <div>\n                    <h3 class=\"font-semibold text-dark mb-1\">Clear, Documented Process</h3>\n                    <p class=\"text-xs text-dark/70 font-light leading-relaxed\">Transparent receipts, corporate invoices, and customs release documents on every transaction.</p>\n                </div>\n            </div>\n        </div>\n\n    </div>\n</section>\n\n",
  "sections/faq.html": "<!-- FAQ SECTION: Clean Collapsible Accordion -->\n<section id=\"faq\" class=\"py-24 bg-offwhite border-b border-bordergray\" aria-labelledby=\"fq\">\n    <div class=\"max-w-3xl mx-auto px-4 sm:px-6\">\n        <div class=\"rv text-center mb-14 space-y-4\">\n            <h2 id=\"fq\" class=\"fh text-3xl sm:text-5xl font-normal text-dark\">Frequently Asked Questions</h2>\n            <p class=\"text-sm text-dark/70 font-light\">Everything you need to know about our travel packages and clearing services.</p>\n        </div>\n\n        <div class=\"space-y-3.5 text-sm\">\n            <details class=\"rv bg-white rounded-2xl border border-bordergray p-5 shadow-sm transition-all\">\n                <summary class=\"flex justify-between items-center font-semibold text-dark\">\n                    <span>Do you offer Hajj and Umrah instalment plans?</span>\n                    <i class=\"chev fa-solid fa-chevron-down text-xs transition-transform duration-300\"></i>\n                </summary>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed mt-4 pt-3 border-t border-bordergray\">\n                    Yes. We offer flexible monthly instalment payment plans for both Hajj and Umrah. You can begin payments months in advance to lock in early flight and hotel reservations. Message us on WhatsApp (+234 803 771 0765) for current packages and schedule options.\n                </p>\n            </details>\n\n            <details class=\"rv bg-white rounded-2xl border border-bordergray p-5 shadow-sm transition-all\">\n                <summary class=\"flex justify-between items-center font-semibold text-dark\">\n                    <span>Can you help with visas and flight tickets to any country?</span>\n                    <i class=\"chev fa-solid fa-chevron-down text-xs transition-transform duration-300\"></i>\n                </summary>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed mt-4 pt-3 border-t border-bordergray\">\n                    Yes. As an accredited travel agency, we issue tickets for domestic and international carriers worldwide. We also provide full visa documentation advisory for the UK, USA, Canada, Schengen Area, UAE, and Saudi Arabia.\n                </p>\n            </details>\n\n            <details class=\"rv bg-white rounded-2xl border border-bordergray p-5 shadow-sm transition-all\">\n                <summary class=\"flex justify-between items-center font-semibold text-dark\">\n                    <span>What documents are needed to clear a car or container at Apapa Port?</span>\n                    <i class=\"chev fa-solid fa-chevron-down text-xs transition-transform duration-300\"></i>\n                </summary>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed mt-4 pt-3 border-t border-bordergray\">\n                    Typically the Original Bill of Lading, Form M, Commercial Invoice, Packing List, and CCVO. For vehicles, chassis details (VIN) are required. Our on-site clearing team confirms the exact checklist for your specific cargo.\n                </p>\n            </details>\n\n            <details class=\"rv bg-white rounded-2xl border border-bordergray p-5 shadow-sm transition-all\">\n                <summary class=\"flex justify-between items-center font-semibold text-dark\">\n                    <span>Where are your offices located?</span>\n                    <i class=\"chev fa-solid fa-chevron-down text-xs transition-transform duration-300\"></i>\n                </summary>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed mt-4 pt-3 border-t border-bordergray\">\n                    Our Head Office is at <strong>12 Itire Road, off Ishaga Road, Opp. First Bank Ojuelegba, Surulere, Lagos</strong>. Our Port Customs Clearing Office is located at <strong>24 Burma Road, Apapa, Lagos</strong>. You are welcome to visit either office during business hours.\n                </p>\n            </details>\n\n            <details class=\"rv bg-white rounded-2xl border border-bordergray p-5 shadow-sm transition-all\">\n                <summary class=\"flex justify-between items-center font-semibold text-dark\">\n                    <span>How do I get a quote quickly?</span>\n                    <i class=\"chev fa-solid fa-chevron-down text-xs transition-transform duration-300\"></i>\n                </summary>\n                <p class=\"text-xs text-dark/70 font-light leading-relaxed mt-4 pt-3 border-t border-bordergray\">\n                    The fastest way is to send a WhatsApp message to <strong>+234 803 771 0765</strong> with your requested service, travel destination/dates, or cargo specifications. Our support desk responds promptly with transparent pricing.\n                </p>\n            </details>\n        </div>\n    </div>\n</section>\n\n",
  "sections/cta.html": "<!-- PRE-FOOTER CALLOUT SECTION -->\n<section class=\"py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-offwhite border-b border-bordergray\">\n    <div class=\"max-w-7xl mx-auto cta-bg rounded-3xl overflow-hidden shadow-2xl relative\">\n        <!-- Dark gradient overlay ensuring text legibility and rich contrast -->\n        <div class=\"bg-gradient-to-r from-dark/95 via-dark/90 to-dark/80 py-16 sm:py-20 lg:py-24 px-6 sm:px-12 lg:px-16 flex flex-col items-center justify-center text-center\">\n            \n            <div class=\"rv max-w-3xl space-y-6\" data-a=\"zoom\">\n                <!-- Heading -->\n                <h2 class=\"fh text-3xl sm:text-5xl lg:text-6xl text-white font-normal leading-[1.15] tracking-tight\">\n                    Ready for Seamless Travel &amp; Global Logistics?\n                </h2>\n\n                <!-- Subtitle -->\n                <p class=\"text-sm sm:text-base lg:text-lg text-white/85 font-light leading-relaxed max-w-2xl mx-auto\">\n                    Speak directly with our accredited team for worldwide flight reservations, flexible Hajj &amp; Umrah instalment packages, custom clearing, or automobile and car sales.\n                </p>\n\n                <!-- High-Impact Action Buttons (Touch-Friendly & Proportional) -->\n                <div class=\"pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto\">\n                    <!-- Primary WhatsApp Button (Vibrant Emerald Green) -->\n                    <a data-wa=\"Hello, I am ready to inquire about your travel or logistics services.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-4.5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm sm:text-base tracking-wide transition-all shadow-xl hover:shadow-green-600/30 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3\">\n                        <i class=\"fa-brands fa-whatsapp text-xl text-white\"></i>\n                        <span>Chat on WhatsApp</span>\n                    </a>\n\n                    <!-- Secondary Call Button (Solid High-Contrast White) -->\n                    <a href=\"tel:+2348037710765\" class=\"w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-4.5 rounded-xl bg-white text-dark hover:bg-neutral-100 font-bold text-sm sm:text-base tracking-wide transition-all shadow-xl hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3\">\n                        <i class=\"fa-solid fa-phone text-sm text-dark\"></i>\n                        <span>Call +234 803 771 0765</span>\n                    </a>\n                </div>\n\n                <!-- Trust Points Strip -->\n                <div class=\"pt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm text-white/75 font-light\">\n                    <span class=\"flex items-center gap-1.5\"><i class=\"fa-solid fa-check text-green-400\"></i> Instant WhatsApp Reply</span>\n                    <span class=\"hidden sm:inline text-white/30\">&bull;</span>\n                    <span class=\"flex items-center gap-1.5\"><i class=\"fa-solid fa-check text-green-400\"></i> Direct Phone Consultation</span>\n                    <span class=\"hidden sm:inline text-white/30\">&bull;</span>\n                    <span class=\"flex items-center gap-1.5\"><i class=\"fa-solid fa-check text-green-400\"></i> 100% Transparent Quotes</span>\n                </div>\n            </div>\n\n        </div>\n    </div>\n</section>\n",
  "sections/contact.html": "<!-- CONTACT SECTION: Form with WhatsApp Redirection + Interactive Map & Addresses -->\n<section id=\"contact\" class=\"py-20 bg-offwhite border-b border-bordergray\" aria-labelledby=\"ct\">\n    <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start\">\n        \n        <!-- Contact Message Form -->\n        <div class=\"rv lg:col-span-6 bg-white rounded-3xl p-8 border border-bordergray shadow-sm space-y-6\" data-a=\"left\">\n            <div>\n                <h2 id=\"ct\" class=\"fh text-3xl text-dark\">Send Us a Message</h2>\n                <p class=\"text-xs text-dark/70 mt-1 font-light\">\n                    Fill in your inquiry below. Submitting will format and open WhatsApp directly with our team.\n                </p>\n            </div>\n\n            <form id=\"cf\" class=\"space-y-4.5 text-sm\">\n                <div>\n                    <label for=\"fn\" class=\"block font-medium mb-1.5 text-dark\">Full Name</label>\n                    <input id=\"fn\" type=\"text\" required autocomplete=\"name\" placeholder=\"Enter your full name\" class=\"w-full px-4 py-3.5 rounded-xl bg-offwhite border border-bordergray focus:bg-white text-dark text-base sm:text-sm transition-colors\">\n                </div>\n\n                <div>\n                    <label for=\"fs\" class=\"block font-medium mb-1.5 text-dark\">Service Required</label>\n                    <select id=\"fs\" class=\"w-full px-4 py-3.5 rounded-xl bg-offwhite border border-bordergray focus:bg-white text-dark text-base sm:text-sm transition-colors\">\n                        <option value=\"General Inquiry\">General Inquiry</option>\n                        <option value=\"Umrah Pilgrimage Package\">Umrah Pilgrimage Package (Instalment Available)</option>\n                        <option value=\"Hajj Pilgrimage Package\">Hajj Pilgrimage Package</option>\n                        <option value=\"Worldwide Flight Ticketing\">Worldwide Flight Ticketing &amp; Reservations</option>\n                        <option value=\"Visa Assistance & Document Advisory\">Visa Assistance &amp; Document Advisory</option>\n                        <option value=\"Custom Clearing\">Custom Clearing</option>\n                        <option value=\"Automobile and Car Sales\">Automobile and Car Sales</option>\n                    </select>\n                </div>\n\n                <div>\n                    <label for=\"fm\" class=\"block font-medium mb-1.5 text-dark\">Message / Inquiry Details</label>\n                    <textarea id=\"fm\" rows=\"4\" required placeholder=\"Provide details like travel dates, destination, or container/vehicle information...\" class=\"w-full px-4 py-3.5 rounded-xl bg-offwhite border border-bordergray focus:bg-white text-dark text-base sm:text-sm transition-colors\"></textarea>\n                </div>\n\n                <button type=\"submit\" class=\"w-full py-4 rounded-xl bg-dark hover:bg-neutral-800 text-white font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 shadow-md active:scale-98 cursor-pointer\">\n                    <i class=\"fa-brands fa-whatsapp text-lg text-green-400\"></i>\n                    <span>Send on WhatsApp</span>\n                </button>\n            </form>\n        </div>\n\n        <!-- Google Maps & Office Addresses -->\n        <div class=\"rv lg:col-span-6 space-y-6\" data-a=\"right\">\n            <div class=\"rounded-3xl border border-bordergray overflow-hidden h-[320px] shadow-sm bg-neutral-100\">\n                <iframe title=\"S.Sofiyullah Travel &amp; Tours office, Ojuelegba, Surulere, Lagos\" src=\"https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.3168735235887!2d3.3547287758362624!3d6.481519093510255!2m3!1f0!0f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8c66e927376f%3A0xb35a09e02c6fa5e!2sOjuelegba%20Rd%2C%20Surulere%2C%20Lagos!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng\" class=\"w-full h-full border-0\" allowfullscreen loading=\"lazy\" referrerpolicy=\"no-referrer-when-downgrade\"></iframe>\n            </div>\n\n            <address class=\"not-italic grid sm:grid-cols-2 gap-4 text-xs\">\n                <div class=\"bg-white rounded-2xl p-5 border border-bordergray space-y-2 shadow-sm\">\n                    <div class=\"flex items-center gap-2.5 font-semibold text-dark text-sm\">\n                        <img src=\"images/logo.png\" alt=\"S.Sofiyullah Logo\" class=\"w-6 h-6 object-contain flex-shrink-0\">\n                        <span>Travel &amp; Tour Head Office</span>\n                    </div>\n                    <p class=\"text-dark/70 font-light leading-relaxed\">\n                        12 Itire Road, off Ishaga Road,<br>\n                        Opp. First Bank Ojuelegba,<br>\n                        Surulere, Lagos, Nigeria\n                    </p>\n                </div>\n\n                <div class=\"bg-white rounded-2xl p-5 border border-bordergray space-y-2 shadow-sm\">\n                    <div class=\"flex items-center gap-2.5 font-semibold text-dark text-sm\">\n                        <div class=\"w-6 h-6 rounded-lg bg-offwhite border border-bordergray flex items-center justify-center flex-shrink-0 text-dark\">\n                            <i class=\"fa-solid fa-ship text-xs\"></i>\n                        </div>\n                        <span>Custom Clearing Office</span>\n                    </div>\n                    <p class=\"text-dark/70 font-light leading-relaxed\">\n                        24 Burma Road,<br>\n                        Apapa Port Terminal Axis,<br>\n                        Apapa, Lagos, Nigeria\n                    </p>\n                </div>\n            </address>\n\n            <div class=\"bg-white rounded-2xl p-5 border border-bordergray flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-sm text-xs\">\n                <div class=\"space-y-1.5\">\n                    <span class=\"text-dark/60 block text-[11px]\">Direct Support Desk</span>\n                    <div>\n                        <a href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"font-bold text-dark text-sm hover:underline inline-flex items-center gap-1.5\">\n                            <i class=\"fa-brands fa-whatsapp text-green-600 text-sm\"></i>\n                            <span>+234 803 771 0765</span>\n                            <span class=\"text-[10px] text-dark/60 font-normal\">(Main WhatsApp)</span>\n                        </a>\n                    </div>\n                    <div class=\"flex flex-wrap items-center gap-x-3 gap-y-1 text-dark/80 text-xs font-medium\">\n                        <span class=\"text-dark/50 text-[11px]\">Call Lines:</span>\n                        <a href=\"tel:+2347040657560\" class=\"hover:underline hover:text-dark flex items-center gap-1\">\n                            <i class=\"fa-solid fa-phone text-[10px] text-dark/50\"></i>\n                            <span>+234 704 065 7560</span>\n                        </a>\n                        <span class=\"text-dark/30 hidden sm:inline\">&bull;</span>\n                        <a href=\"tel:+2348070810724\" class=\"hover:underline hover:text-dark flex items-center gap-1\">\n                            <i class=\"fa-solid fa-phone text-[10px] text-dark/50\"></i>\n                            <span>+234 807 081 0724</span>\n                        </a>\n                    </div>\n                </div>\n                <div class=\"pt-3 sm:pt-0 border-t sm:border-t-0 sm:border-l border-bordergray sm:pl-5 w-full sm:w-auto\">\n                    <span class=\"text-dark/60 block text-[11px]\">Official Email</span>\n                    <a href=\"mailto:ssofiyullahtraveltours99@gmail.com\" class=\"font-medium text-dark hover:underline break-all\">ssofiyullahtraveltours99@gmail.com</a>\n                </div>\n            </div>\n        </div>\n\n    </div>\n</section>\n\n",
  "sections/footer.html": "<!-- FOOTER SECTION -->\n<footer class=\"bg-dark text-white pt-16 pb-12 border-t border-white/10\">\n    <div class=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12\">\n        \n        <div class=\"grid grid-cols-1 md:grid-cols-4 gap-10 text-xs text-white/70\">\n            <!-- Column 1: Brand Info -->\n            <div class=\"space-y-4\">\n                <div class=\"flex items-center gap-3\">\n                    <div class=\"p-1.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 shadow-sm\">\n                        <img src=\"images/logo.png\" alt=\"S.Sofiyullah Travel &amp; Tours Logo\" width=\"42\" height=\"34\" class=\"h-8 w-auto object-contain\">\n                    </div>\n                    <span class=\"fh font-bold text-xl text-white\">S.Sofiyullah</span>\n                </div>\n                <p class=\"text-[11px] text-white/60 leading-relaxed font-light\">\n                    Licensed Hajj &amp; Umrah Travel Agency, Flight Ticketing Partner, and Licensed Custom Clearing Agent. CAC Registration: RC 7080238.\n                </p>\n            </div>\n\n            <!-- Column 2: Quick Links (No Leadership) -->\n            <nav aria-label=\"Footer Navigation\" class=\"space-y-3\">\n                <h4 class=\"fh text-sm font-bold text-white\">Quick Links</h4>\n                <ul class=\"space-y-2 font-light text-[11px]\">\n                    <li><a href=\"#home\" class=\"hover:text-white transition-colors\">Home</a></li>\n                    <li><a href=\"#services\" class=\"hover:text-white transition-colors\">Services Offered</a></li>\n                    <li><a href=\"#process\" class=\"hover:text-white transition-colors\">How It Works</a></li>\n                    <li><a href=\"#about\" class=\"hover:text-white transition-colors\">Why Choose Us</a></li>\n                    <li><a href=\"#faq\" class=\"hover:text-white transition-colors\">Frequently Asked Questions</a></li>\n                    <li><a href=\"#contact\" class=\"hover:text-white transition-colors\">Contact Us</a></li>\n                </ul>\n            </nav>\n\n            <!-- Column 3: Contact Info -->\n            <div class=\"space-y-3\">\n                <h4 class=\"fh text-sm font-bold text-white\">Customer Support</h4>\n                <div class=\"space-y-2 text-[11px] font-light\">\n                    <p><strong class=\"text-white\">Email:</strong> <a href=\"mailto:ssofiyullahtraveltours99@gmail.com\" class=\"hover:text-white\">ssofiyullahtraveltours99@gmail.com</a></p>\n                    <p><strong class=\"text-white\">Main WhatsApp:</strong> <a href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"hover:text-white font-medium\">+234 803 771 0765</a></p>\n                    <p><strong class=\"text-white\">Direct Phone Lines:</strong><br>\n                        <a href=\"tel:+2347040657560\" class=\"hover:text-white\">+234 704 065 7560</a><br>\n                        <a href=\"tel:+2348070810724\" class=\"hover:text-white\">+234 807 081 0724</a>\n                    </p>\n                    <p><strong class=\"text-white\">Head Office:</strong> Surulere, Lagos State</p>\n                    <p><strong class=\"text-white\">Port Office:</strong> 24 Burma Road, Apapa, Lagos</p>\n                </div>\n            </div>\n\n            <!-- Column 4: WhatsApp Direct Inquiry -->\n            <div class=\"space-y-4\">\n                <h4 class=\"fh text-sm font-bold text-white\">Direct Inquiry</h4>\n                <p class=\"text-[11px] text-white/60 leading-relaxed font-light\">\n                    Message our team directly on WhatsApp for immediate booking quotes and consultation.\n                </p>\n                <a data-wa=\"Hello, I would like to make an inquiry.\" href=\"https://wa.me/2348037710765\" target=\"_blank\" rel=\"noopener\" class=\"inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-dark text-xs font-semibold hover:bg-offwhite transition-colors shadow-sm\">\n                    <i class=\"fa-brands fa-whatsapp text-sm text-green-600\"></i>\n                    <span>Chat on WhatsApp</span>\n                </a>\n            </div>\n        </div>\n\n        <!-- Footer Bottom -->\n        <div class=\"pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-[11px] text-white/40 gap-4 text-center sm:text-left font-light\">\n            <p>&copy; <span id=\"yr\"></span> S.Sofiyullah Travel &amp; Tours Agency Ltd. All rights reserved.</p>\n            <div class=\"flex flex-wrap items-center justify-center sm:justify-end gap-x-3 gap-y-1\">\n                <span>RC: 7080238</span>\n                <span class=\"text-white/20\">&bull;</span>\n                <span>IATA &amp; NANTA Accredited</span>\n                <span class=\"text-white/20\">&bull;</span>\n                <span>Lagos, Nigeria</span>\n            </div>\n        </div>\n\n    </div>\n</footer>\n\n"
};

// Fallback Schema Structured Data
const SCHEMA_FALLBACK = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TravelAgency", "LocalBusiness"],
      "name": "S.Sofiyullah Travel & Tours Agency Ltd",
      "telephone": ["+2348037710765", "+2347040657560", "+2348070810724"],
      "email": "ssofiyullahtraveltours99@gmail.com",
      "image": "images/og-image.jpg",
      "identifier": "RC 7080238",
      "priceRange": "$$",
      "areaServed": ["Lagos", "Nigeria", "Worldwide"],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "12 Itire Road, off Ishaga Road, Opp. First Bank Ojuelegba",
        "addressLocality": "Surulere",
        "addressRegion": "Lagos",
        "addressCountry": "NG"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Hajj & Umrah packages with instalment plans"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Worldwide flight ticketing and visa assistance"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Custom Clearing"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Automobile and Car Sales"
            }
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you offer Hajj and Umrah instalment plans?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We offer flexible monthly instalment payment plans for both Hajj and Umrah pilgrims. Message us on WhatsApp (+2348037710765) for package details and payment schedules."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help with visas and flight tickets to any country?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We issue tickets worldwide as an IATA and NANTA accredited travel agency and provide comprehensive visa advisory. Tell us your destination and dates for a direct quote."
          }
        },
        {
          "@type": "Question",
          "name": "What documents are needed to clear a car or container at Apapa Port?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Typically the Original Bill of Lading, Form M, Commercial Invoice, Packing List, and CCVO. Our on-site clearing team guides you through the exact requirements."
          }
        },
        {
          "@type": "Question",
          "name": "Where are your offices located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Head Office: 12 Itire Road, off Ishaga Road, Opp. First Bank Ojuelegba, Surulere, Lagos. Port Office: 24 Burma Road, Apapa, Lagos."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly do you respond to inquiries?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We reply promptly on WhatsApp at +2348037710765 during business hours with quotes and immediate booking support."
          }
        }
      ]
    }
  ]
}
;

/**
 * Loads Schema.org Structured Data from data/schema.json and injects into <head>
 */
async function loadStructuredData() {
    try {
        const response = await fetch('data/schema.json');
        if (response.ok) {
            const data = await response.json();
            injectJsonLd(data);
            return;
        }
    } catch (e) {
        // Fallback for file:// protocol or offline
    }
    if (typeof SCHEMA_FALLBACK !== 'undefined') {
        injectJsonLd(SCHEMA_FALLBACK);
    }
}

function injectJsonLd(data) {
    if (document.querySelector('script[data-schema="true"]')) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-schema', 'true');
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
}

/**
 * Loads modular section files into placeholders [data-include]
 */
async function loadSections() {
    loadStructuredData();
    const includeElements = $('[data-include]');
    
    const loadPromises = Array.from(includeElements).map(async (elem) => {
        const file = elem.getAttribute('data-include');
        let html = '';
        
        try {
            const response = await fetch(file);
            if (response.ok) {
                html = await response.text();
            } else {
                throw new Error('Network response not ok');
            }
        } catch (err) {
            // Use fallback template if fetch is blocked (e.g. local file:// protocol)
            if (SECTION_FALLBACKS[file]) {
                html = SECTION_FALLBACKS[file];
            }
        }

        if (html) {
            elem.outerHTML = html;
        }
    });

    await Promise.all(loadPromises);
    initApp();
}

/**
 * Initializes all page features once modular sections are injected into the DOM
 */
function initApp() {
    // 1. Initialize all WhatsApp Links with data-wa attributes
    $('[data-wa]').forEach((elem) => {
        const text = elem.dataset.wa || 'Hello, I would like to make an inquiry.';
        elem.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
    });

    // 2. Set Dynamic Copyright Year
    const yearElem = document.getElementById('yr') || document.getElementById('currentYear');
    if (yearElem) {
        yearElem.textContent = new Date().getFullYear();
    }

    // 3. Hero Background Slideshow & Navigation Controls
    const slides = $('.slide');
    const dots = $('.dot');
    const nextBtn = document.getElementById('heroNext');
    const prevBtn = document.getElementById('heroPrev');
    let currentSlide = 0;
    let slideInterval = null;

    function setSlide(index) {
        if (!slides.length) return;
        slides.forEach((slide, i) => {
            slide.classList.toggle('on', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('on', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        setSlide((currentSlide + 1) % slides.length);
    }

    function prevSlide() {
        setSlide((currentSlide - 1 + slides.length) % slides.length);
    }

    function startSlideShow() {
        if (slides.length > 1) {
            slideInterval = setInterval(nextSlide, 6000);
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            setSlide(index);
            startSlideShow();
        });
    });

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            nextSlide();
            startSlideShow();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            clearInterval(slideInterval);
            prevSlide();
            startSlideShow();
        });
    }

    startSlideShow();

    // 4. Mobile Navigation Drawer Controller (Smooth Open/Close Animations & Overlay)
    const mobileBtn = document.getElementById('mb');
    const mobileDrawer = document.getElementById('mm-drawer');
    const mobileBackdrop = document.getElementById('mm-backdrop');
    const mobileCloseBtn = document.getElementById('mm-close');
    const menuIcon = document.getElementById('mi');

    function openMobileMenu() {
        if (!mobileDrawer) return;
        mobileBackdrop?.classList.add('open');
        mobileDrawer.classList.add('open');
        mobileDrawer.setAttribute('aria-hidden', 'false');
        mobileBtn?.setAttribute('aria-expanded', 'true');
        document.body.classList.add('menu-open');
        if (menuIcon) menuIcon.className = 'fa-solid fa-xmark text-xl';
    }

    function closeMobileMenu() {
        if (!mobileDrawer) return;
        mobileBackdrop?.classList.remove('open');
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileBtn?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('menu-open');
        if (menuIcon) menuIcon.className = 'fa-solid fa-bars text-xl';
    }

    window.closeMobileMenu = closeMobileMenu;

    if (mobileBtn) {
        mobileBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mobileDrawer?.classList.contains('open');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });
    }

    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeMobileMenu();
        });
    }

    if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', closeMobileMenu);
    }

    // Close Mobile Menu when clicking a nav link
    $('.ml').forEach((link) => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer?.classList.contains('open')) {
            closeMobileMenu();
        }
    });

    // 5. Scroll Reveal & Animated Number Counters
    const animatedCounters = new Set();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                
                // Handle number counting elements inside entry
                const counters = entry.target.querySelectorAll('.cnt');
                counters.forEach((cnt) => {
                    if (!animatedCounters.has(cnt)) {
                        animatedCounters.add(cnt);
                        const target = parseInt(cnt.dataset.to, 10) || 0;
                        const duration = 1600;
                        const startTime = performance.now();
                        
                        function updateCounter(currentTime) {
                            const elapsed = currentTime - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const easeOut = 1 - Math.pow(1 - progress, 3);
                            cnt.textContent = Math.floor(easeOut * target);
                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            } else {
                                cnt.textContent = target;
                            }
                        }
                        requestAnimationFrame(updateCounter);
                    }
                });
            } else {
                if (entry.boundingClientRect.top < 0) {
                    entry.target.classList.add('out-up');
                } else {
                    entry.target.classList.remove('out-up');
                }
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    $('.rv').forEach((el) => observer.observe(el));

    // 6. Reading Progress Bar & Active Section Tracker
    const progressBar = document.getElementById('bar');
    const navLinks = $('.nl');
    const sections = $('section[id]');

    window.addEventListener('scroll', () => {
        if (progressBar) {
            const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = totalScroll > 0 ? (window.scrollY / totalScroll) * 100 : 0;
            progressBar.style.width = `${progress}%`;
        }

        let activeSectionId = '';
        sections.forEach((section) => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 140) {
                activeSectionId = section.id;
            }
        });

        if (activeSectionId) {
            navLinks.forEach((link) => {
                const href = link.getAttribute('href');
                link.classList.toggle('active', href === `#${activeSectionId}`);
            });
        }
    }, { passive: true });

    // 7. Contact Form WhatsApp Redirection
    const contactForm = document.getElementById('cf') || document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = (document.getElementById('fn') || document.getElementById('formName'))?.value.trim() || '';
            const service = (document.getElementById('fs') || document.getElementById('formService'))?.value.trim() || 'General Inquiry';
            const message = (document.getElementById('fm') || document.getElementById('formMessage'))?.value.trim() || '';
            
            const fullMessage = `Hello S.Sofiyullah Travel & Tours,\n\nName: ${name}\nService: ${service}\nInquiry: ${message}`;
            const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(fullMessage)}`;
            
            window.open(url, '_blank', 'noopener,noreferrer');
        });
    }
}

// Initialize loading on DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSections);
} else {
    loadSections();
}
