# The Shamrock - Irish Pub Website PRD

## Original Problem Statement
Irish pub website in Bern called 'The Shamrock'. Build the main page with attached pictures, page to take reservations and send emails to bern@theshamrock.ch, 3rd tab with menus (attached Drinks and food menu) and get information from about from Google main page.

## Architecture
- **Frontend**: React with Tailwind CSS, Shadcn/UI components
- **Backend**: FastAPI with MongoDB
- **Email**: Resend (API key required for live emails)
- **Design**: Dark luxury theme with gold (#D4AF37) and emerald accents

## User Personas
1. **Local Bern Residents**: Looking for evening drinks and Irish pub atmosphere
2. **Tourists**: Seeking authentic Irish experience in Switzerland
3. **Event Planners**: Groups booking for events or celebrations

## Core Requirements (Static)
- [x] Homepage with hero, about section, gallery
- [x] Reservation system with email notifications
- [x] Menu page with food and drinks tabs
- [x] Responsive design for all devices
- [x] Contact information and opening hours

## What's Been Implemented (Jan 2026)
1. **Homepage**: Hero section with pub images, About section, Gallery bento grid, Features, CTA
2. **Reservations Page**: Full booking form with calendar, time slots, guest selection
3. **Menu Page**: Food and Drinks tabs with categorized items and CHF prices
4. **Navigation**: Sticky navbar with mobile hamburger menu
5. **Footer**: Contact info, opening hours, quick links
6. **Backend**: Reservation API, Menu API, Email integration (Resend)

## P0 Features Remaining
- None for MVP

## P1 Features (Nice to Have)
- Google Maps integration for location
- Event inquiry form
- Live sports schedule
- Customer reviews/testimonials

## P2 Features (Future)
- Online ordering system
- Loyalty program
- Newsletter signup
- Multi-language support (German/English toggle)

## Email Configuration Required
To enable reservation emails:
1. Get API key from https://resend.com
2. Add to `/app/backend/.env`: `RESEND_API_KEY=re_xxxxx`
3. Restart backend: `sudo supervisorctl restart backend`

## Next Tasks
1. Configure Resend API key for live emails
2. Add actual pub address and phone number
3. Consider adding Google Maps embed
