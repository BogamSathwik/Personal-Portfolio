// ─────────────────────────────────────────────────────────────────────────────
//  EDIT ME — everything personal lives in this ONE file.
// ─────────────────────────────────────────────────────────────────────────────

export const SITE = {
  brand: 'Sathwik',        // shown in the top nav pill
  name: 'SATHWIK',         // the GIANT word in the background
  uppercase: true,
};

export const ABOUT = {
  headline: ['Hey,', "I'm", 'Sathwik'],
  text: [
    'AI website builder and software-related services for people and businesses.',
    'Modern, fast websites — built with AI-assisted workflows, delivered personally.',
  ],
};

export const CONTACT = {
  email: 'bogamsathwik@gmail.com',   // click the big email to copy it
};

// WhatsApp — clicking it (top nav text button, no icon, or the hover-menu label) opens a chat.
// wa.me needs the country code: 91 (India) + your 10-digit number.
export const WHATSAPP = {
  label: 'WhatsApp',
  url: 'https://wa.me/917013001682',
  number: '7013001682',
};

// Menu entries: 'about' | 'projects' | 'contact' | 'whatsapp' (external) | https:// link
export const MENU = [
  { label: 'Projects', action: 'projects' },
  { label: 'About', action: 'about' },
  { label: 'WhatsApp', action: 'whatsapp' },
  { label: 'Contact', action: 'contact' },
];

// Projects — YOUR projects go here later (name, live url, one-line about,
// logo path in assets/projects/ or '' for an initials chip, brand colour,
// backdrop style: 'sunny' | 'night' | 'grid'). Placeholders for now.
export const PROJECTS = [
  { name: 'MyBlocks Estates', url: 'https://real-estate-application-6.vercel.app/', logo: '', color: '#78836b', style: 'night', about: 'Real estate marketplace & operations platform' },
  { name: 'Agents Marketplace', url: 'https://agentsmarketplace-eight.vercel.app/', logo: '', color: '#6366f1', style: 'grid', about: 'One-stop shop for AI agents, official software & implementation experts' },
  { name: 'Project Three', url: 'https://example.com', logo: '', color: '#1c1c3a', style: 'night', about: 'One line describing project three' },
];

// Mascot looks in the left picker (font + appearance per look).
// thumb: optional thumbnail image path ('' = generated placeholder).
export const LOOKS = [
  { id: 'classic', label: 'Classic',    theme: 'classic', thumb: '' },
  { id: 'sketch',  label: 'Sketch',     theme: 'sketch',  thumb: '' },
];

// Your mascot artwork (transparent PNG, processed from images/good1.png;
// phones automatically load the smaller "me-mobile.png" rendition if present;
// the good.png cutout experiment is kept as assets/mascot/me-good-cutout.png)
export const MASCOT_IMAGE = 'assets/mascot/me.png';
