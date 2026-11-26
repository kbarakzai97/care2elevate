// Shared destinations for calls to action across the site.
// Update a link here and every button that uses it follows.

export const PROGRAMS_PATH = '/new-beginning'
export const ABOUT_WORK_PATH = '/mission'
export const CONTACT_PATH = '/contact'

// "Book a Call" opens the contact form with the subject pre-filled.
// Swap this for a scheduling link (e.g. Calendly) when one exists.
export const BOOK_CALL_PATH = `${CONTACT_PATH}?subject=${encodeURIComponent('Book a Call')}`
export const VOLUNTEER_PATH = `${CONTACT_PATH}?subject=${encodeURIComponent('Volunteering')}`

export const REGISTER_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSexLrwpVzr6-FAT37n1CCyYnFZf502SDDkeTNAgXqz0FgRKHA/viewform'
export const DONATE_URL = 'https://paypal.me/circleofsistars'
