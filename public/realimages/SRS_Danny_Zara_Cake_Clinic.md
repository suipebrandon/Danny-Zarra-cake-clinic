# Software Requirements Specification (SRS) for Danny's Zara Cake Clinic Website

## 1. Introduction

### 1.1 Purpose
This SRS document outlines the requirements for developing a modern, interactive, and professional website for **Danny's Zara Cake Clinic** (DZCC), a premium cake bakery and training academy owned by Danny Zara in Limbe, Cameroon. The website aims to:
- Showcase luxury custom cakes and pastries
- Facilitate online orders and inquiries
- Promote professional cake training programs
- Enhance brand visibility for local (Limbe, Buea, Yaoundé) and international clients (diaspora)
- Support business growth through e-commerce and digital marketing features

### 1.2 Scope
The website will include:
- Public-facing sections for portfolio, services, training, and ordering
- Interactive elements for custom cake requests
- Admin backend for managing content and orders
- Integration with WhatsApp, social media, and local payment systems
Out of scope: Full inventory management system, advanced CRM (can be phased).

### 1.3 Definitions and Acronyms
- DZCC: Danny's Zara Cake Clinic
- CFA: Central African Franc (local currency)
- MTN/Orange Money: Popular mobile money services in Cameroon

### 1.4 References
- Danny Zara's Facebook Business Page: https://www.facebook.com/dannyzaracakesclinic/
- Personal Page: https://www.facebook.com/danny.swizer.7/
- Instagram: @danny_zara_2
- TikTok: @dannyzara2
- Contact: +237 6 81 99 87 26, endohrose@gmail.com

## 2. Overall Description

### 2.1 Product Perspective
Danny's Zara Cake Clinic is a luxury cake studio in New Town, Adamu Street, Limbe, known for sculptural masterpieces (dress cakes, mansion/bottle cakes, character cakes), high-value orders (up to 2.8–4 million CFA), and professional training. The website will replace the non-functional dannyzaracakesclinic.com and serve as the central digital hub.

### 2.2 Product Functions
- Visual portfolio of award-winning cakes
- Custom order placement
- Training program promotion and registration
- Client testimonials and success stories
- Location and contact integration

### 2.3 User Classes and Characteristics
1. **Customers** (Cake buyers): Local residents, event planners, corporations
2. **Aspiring Bakers** (Training participants): Beginners to intermediates from Cameroon and region
3. **Visitors/Browsers**: Social media followers, diaspora
4. **Admin** (Danny Zara / staff): Content and order management

### 2.4 Operating Environment
- Web browsers (Chrome, Safari, Firefox) on mobile and desktop
- Hosting: Reliable Cameroon-friendly host with good African latency
- Languages: English (primary) + French toggle

## 3. Specific Requirements

### 3.1 Functional Requirements

#### 3.1.1 Homepage
- Hero section: High-quality video or slideshow of cake decorating / grand opening in Limbe (November 2025)
- Tagline: "Luxury Cake Artistry & Professional Training in Limbe"
- Quick actions: "Order a Cake", "Join Training", "View Portfolio"
- Featured cakes carousel
- Testimonials from high-profile clients (e.g., Gelam Dickson, artists)
- Instagram/TikTok feed embed
- Location highlight: Adamu Street, New Town, Limbe

#### 3.1.2 Portfolio Gallery
- Masonry grid with filters: Wedding, Birthday, Sculptural, Pastries, Corporate
- Modal pop-up with high-res images, descriptions, and "Order Similar" button
- Search by occasion or theme

#### 3.1.3 Cake Ordering System
- Multi-step form:
  - Occasion (Birthday, Wedding, etc.)
  - Size/tiers and estimated price range
  - Flavors (vanilla, chocolate, red velvet, etc.)
  - Design description + image upload
  - Delivery/Pickup date and location (Limbe, Buea, etc.)
  - Personalization notes
- Price estimator tool
- Direct WhatsApp button for quotes
- Order confirmation with reference number

#### 3.1.4 Training Academy
- Detailed program info: 2-week intensive beginners course
- Dates: e.g., June 16-30 sessions
- Fees: 120,000 – 130,000 CFA (non-negotiable)
- Inclusions: Hands-on practical, materials
- Accommodation option: 40,000 CFA for 2 weeks
- Curriculum outline (fondant, piping, sculpting, etc.)
- Registration form with installment options
- Testimonials from past students

#### 3.1.5 About Us
- Danny Zara's bio: Pageant titles (Miss Premium African Cameroon, etc.), CEO, trainer, philanthropist
- Business story: From dream to physical bakery launch in Limbe
- Values: Creativity, luxury, skill empowerment, community

#### 3.1.6 Services
- Custom Cakes & Sculptures
- Pastries (chin-chin, doughnuts, cookies)
- Event Decor & Room Surprises
- Cake Training & Masterclasses

#### 3.1.7 Contact & Location
- Embedded Google Map for Adamu Street, New Town, Limbe
- Full contact details
- Inquiry form
- WhatsApp floating chat widget

#### 3.1.8 Additional Features
- Blog/News section for updates and tips
- Customer login for order tracking (optional Phase 2)
- Admin dashboard: Manage orders, gallery, training schedules, inquiries
- Multilingual support (EN/FR)

### 3.2 Non-Functional Requirements

#### 3.2.1 Performance
- Page load < 3 seconds
- Optimized images (WebP format)

#### 3.2.2 Design & UX
- Luxury aesthetic: Soft pastels (pink, gold, cream, teal), elegant fonts
- Mobile-first, fully responsive
- Smooth animations and scroll effects
- High-quality photography focus

#### 3.2.3 Security & Compliance
- HTTPS
- GDPR-like data protection for forms
- Secure file uploads
- Anti-spam on contact forms

#### 3.2.4 Reliability & Scalability
- 99% uptime
- Capable of handling photo gallery growth

#### 3.2.5 SEO & Marketing
- Optimized for keywords: "cakes Limbe", "cake training Cameroon", "luxury cakes Buea"
- Social sharing buttons
- Analytics integration

## 4. Assumptions and Dependencies
- High-resolution photos and videos provided by Danny Zara
- Domain dannyzaracakesclinic.com to be properly configured
- Payment integrations: MTN Mobile Money, Orange Money, bank transfer
- Content approval by owner

## 5. Appendices
- Sample user flows
- Wireframe descriptions
- Tech stack recommendation: Next.js/React or WordPress with Elementor for ease of updates by non-technical owner

**Document Version**: 1.0  
**Date**: May 31, 2026  
**Prepared for**: Danny Zara, CEO Danny's Zara Cake Clinic