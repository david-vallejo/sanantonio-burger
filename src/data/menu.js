// The full menu, copied from the in-store board. Edit prices and items here;
// the home page and /menu/ both read this file.

export const sections = [
  {
    id: 'burgers',
    title: 'Signature burgers',
    note: 'Every burger is 8 oz of beef on a Coca bun. Add fries or yuca fries for $3.99.',
    items: [
      { name: 'La Callejera', toast: '542ba3bd-ed95-4c31-b1b8-4e2864ceb2c5', price: '11.99', image: 'la-callejera',
        desc: '8 oz beef, American cheese, lettuce, tomato, onion, pickles and mayo-ketchup.' },
      { name: 'La Vendida', toast: 'a9fb00b4-dc44-4f48-9c9f-206d6dfa89c6', price: '12.99', image: 'la-vendida',
        desc: '8 oz beef, bacon, American cheese, lettuce, tomato, caramelized onions, pickles, garlic sauce and cilantro aioli.' },
      { name: 'La Patrona', toast: '97e22172-a756-4c81-ac1a-8beddfd38d6a', price: '13.99', badge: 'Best seller',
        desc: '8 oz beef, bacon, avocado, American cheese, lettuce, tomato, caramelized onions, potato sticks, pineapple sauce and garlic sauce.' },
      { name: 'La Reina', toast: 'cc0b6b9d-262e-49cc-bbc2-02d7f0f22b7d', price: '14.99', badge: 'Chef’s pick', image: 'la-reina-tray',
        desc: '8 oz beef, bacon, grilled pineapple, avocado, fried egg, American cheese, lettuce, tomato, caramelized onions, potato sticks, mayo-ketchup and cilantro aioli.' },
    ],
  },
  {
    id: 'street',
    title: 'Street plates & hot dogs',
    items: [
      { name: 'Salchipapa', toast: '3a7f06d3-eb0a-4298-ad76-1be7346534d6', price: '12.99',
        desc: 'Crispy fries and Colombian yellow potatoes topped with beef sausage, pink sauce and shredded mozzarella.' },
      { name: 'El Rico Hot Dog', toast: 'd6681373-5978-4d22-bec1-86bb94b6ff06', price: '9.99',
        desc: 'Two slices of bacon, cheese sauce, potato sticks, pineapple sauce, mayo-ketchup and lettuce on a toasted bun.' },
      { name: 'El Pobre Hot Dog', toast: '94fea01c-a972-4a51-8165-2f418ee5a323', price: '7.99',
        desc: 'Classic beef frank, cheese sauce, mustard and ketchup on a toasted bun.' },
    ],
  },
];

export const addons = [
  ['Extra beef patty', '5.99'], ['Egg', '1.00'], ['Bacon', '2.50'], ['Avocado', '3.00'],
  ['Potato sticks', '2.00'], ['Grilled corn', '1.50'], ['Grilled pineapple', '2.50'],
  ['Caramelized onions', '2.00'], ['Jalapeños', '1.99'], ['Mozzarella cheese', '1.99'], ['Cheese sauce', '1.50'],
];

export const sauces = {
  price: '0.75',
  list: [
    { name: 'Ají', spicy: true }, { name: 'Garlic' }, { name: 'Pineapple' },
    { name: 'Honey mustard' }, { name: 'Cilantro aioli' }, { name: 'Mayo-ketchup' },
  ],
};
