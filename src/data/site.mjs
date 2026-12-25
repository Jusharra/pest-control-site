// Site-wide settings. Change the name here and it changes on every page.
export const site = {
  name: 'Your Brand Pest Control',
  short: 'Your Brand',
  url: 'https://example.com',
  phone: '(800) 555-0100', // general number, used on pages that belong to no city
  sample: true, // true = shows the sample notice and keeps search engines out
};
export const tel = (p) => 'tel:+1' + p.replace(/\D/g, '');
