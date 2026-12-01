# Plum & Pearl Salon — Standalone Website

A responsive static website concept for Plum & Pearl Salon, Kampala, Uganda, prepared by Bridan Digital.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For a local development server, run:
```bash
python3 -m http.server 8000
```
Then visit http://localhost:8000.

## Included
- Responsive customer-facing salon website
- Home, story, services, gallery, booking and contact sections
- Appointment request form with browser-local demo storage
- Mobile navigation
- SEO title and description
- Editable content and clear placeholders

## Important before going live
This is a front-end demonstration, not a deployed or production booking system.
- Replace placeholder contact information, exact address, opening hours and service prices.
- Add the salon's approved phone/WhatsApp number in `script.js` (`salonPhone`) using international digits only, e.g. `2567XXXXXXXX`.
- Replace moodboard/gallery images with salon-owned or licensed images.
- Connect the booking form to a secure backend or booking provider if the salon needs staff-managed bookings across devices.
- Add a real map embed and verified social links once supplied.
- Set up hosting and a domain.

## Admin
No production admin dashboard or authentication is included in this static demo. Appointment requests without WhatsApp configured are stored only in the visitor's browser and are not sent to salon staff. A secure admin/booking backend should be implemented as a separate production phase.
