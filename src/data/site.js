// Restaurant settings: the one file to edit for name, phone, address, hours,
// ordering and socials. Every page reads from here (like the .cfm header vars).

export const site = {
  name: 'San Antonio Burgers',
  shortName: 'San Antonio',
  tagline: 'Hamburguesería',
  description: 'Colombian-style burgers at Cali Eatery in Riverview, FL. 8 oz beef burgers stacked with bacon, avocado, fried egg, potato sticks and house sauces.',
  url: 'https://sanantonio-burger.com',

  phone: '813-710-0568',
  phoneTel: '+18137100568',
  whatsapp: 'https://wa.me/18137100568',
  email: 'info@sanantonio-burger.com',

  // Online ordering (Cali Eatery's Toast page, shared with the other kitchens)
  orderUrl: 'https://toast.app/r/cali-aji-kitchen-bakery-10664-u-s-301/order',
  toastItem: (guid) => `https://toast.app/r/cali-aji-kitchen-bakery-10664-u-s-301/order/item-x_${guid}`,
  delivery: [
    { name: 'DoorDash', href: 'https://www.doordash.com/store/san-antonio-burgers-riverview-32125613/' },
  ],

  address: { venue: 'Inside Cali Eatery', street: '10664 US-301', city: 'Riverview', state: 'FL', zip: '33578' },
  mapsUrl: 'https://maps.google.com/?q=10664+US-301,+Riverview,+FL+33578',

  // TODO: confirm real hours with the kitchen, then list them day by day.
  hours: ['Call or check online ordering for today’s hours'],

  socials: [
    { name: 'Instagram', href: 'https://instagram.com/sanantonioburgers', icon: 'instagram' },
    { name: 'Facebook', href: 'https://facebook.com/sanantonioburgers', icon: 'facebook' },
    { name: 'TikTok', href: 'https://tiktok.com/@sanantonioburgers', icon: 'tiktok' },
  ],

  // Sister kitchen in the same food hall
  sibling: { name: 'Om! Rotisserie Chicken', href: 'https://david-vallejo.github.io/om-rotisserie-chicken/' }, // TODO: live domain

  builtBy: { name: 'Terrific Websites', href: 'https://terrificwebsites.com/' },
};

export const nav = [
  { label: 'Menu', href: '/menu/' },
  { label: 'Burgers', href: '/#burgers' },
  { label: 'Visit', href: '/#visit' },
];
