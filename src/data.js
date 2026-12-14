export const categories = [
  { name: 'Kitchen', color: '#E91B39', image: 'photo-1556911220-bff31c812dba', tagline: 'Good things happen in the kitchen.' },
  { name: 'Travel', color: '#179FD5', image: 'photo-1553062407-98eeb64c6a62', tagline: 'Go further, carry better.' },
  { name: 'Living', color: '#6FBE44', image: 'photo-1616486338812-3dadae4b4ace', tagline: 'Little touches. Big feeling.' },
  { name: 'Beauty', color: '#EF4B7F', image: 'photo-1608248543803-ba4f8c70ae0b', tagline: 'A little time, just for you.' },
  { name: 'Tech', color: '#8559A5', image: 'photo-1505740420928-5e560c06d30e', tagline: 'Smarter ways to switch off.' },
  { name: 'Care', color: '#F89628', image: 'photo-1608571423902-eed4a5ad8108', tagline: 'Everyday care, made simple.' },
  { name: 'Bathroom', color: '#737E85', image: 'photo-1620626011761-996317b8d101', tagline: 'Make room for a reset.' },
]

const image = (id, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const products = [
  { id: 'electric-kettle', name: 'Electric Kettle (1.5 L)', category: 'Kitchen', price: 1899, originalPrice: 2499, rating: 4.8, reviews: 124, image: image('photo-1608354580875-30bd4168b351'), description: 'A considered everyday essential with quick-boil performance and a beautifully balanced silhouette.', details: ['1.5 L capacity', 'Auto shut-off safety', 'Cordless 360° base', 'Stainless steel interior'] },
  { id: 'travel-backpack', name: 'Travel Backpack (30 L)', category: 'Travel', price: 2499, originalPrice: 3299, rating: 4.9, reviews: 86, image: image('photo-1553062407-98eeb64c6a62'), description: 'A lightweight, organised companion designed to move effortlessly from weekday commutes to weekend escapes.', details: ['30 L capacity', 'Water-resistant finish', 'Padded laptop sleeve', 'Multiple quick-access pockets'] },
  { id: 'aroma-diffuser', name: 'Aroma Diffuser', category: 'Living', price: 1699, originalPrice: 2199, rating: 4.7, reviews: 93, image: image('photo-1602874801007-bd458bb1b8b6'), description: 'Bring a softer rhythm to your space with a quiet mist, warm ambient glow and a tactile ceramic-inspired finish.', details: ['Whisper-quiet operation', 'Soft ambient light', 'Auto-off timer', 'Up to 8 hours of mist'] },
  { id: 'wireless-headphones', name: 'Wireless Headphones', category: 'Tech', price: 3299, originalPrice: 4499, rating: 4.8, reviews: 211, image: image('photo-1505740420928-5e560c06d30e'), description: 'Rich, balanced sound and all-day comfort for the playlists, calls and quiet moments that make your day.', details: ['Up to 30-hour battery', 'Soft over-ear cushions', 'Built-in microphone', 'USB-C fast charging'] },
  { id: 'water-bottle', name: 'Insulated Bottle (850 ml)', category: 'Travel', price: 999, originalPrice: 1299, rating: 4.6, reviews: 57, image: image('photo-1602143407151-7111542de6e8'), description: 'Your daily hydration sidekick, made to keep drinks at just the right temperature wherever you are.', details: ['850 ml capacity', 'Double-wall insulation', 'Leak-resistant lid', 'Easy-clean wide mouth'] },
  { id: 'food-storage-set', name: 'Food Storage Set (4 pcs)', category: 'Kitchen', price: 1299, originalPrice: 1699, rating: 4.8, reviews: 112, image: image('photo-1556911220-bff31c812dba'), description: 'A versatile set that makes prep, serving and storing feel a little more effortless.', details: ['Set of four', 'Food-safe materials', 'Easy to clean', 'Space-saving design'] },
  { id: 'portable-blender', name: 'Portable Blender (350 ml)', category: 'Kitchen', price: 1599, originalPrice: 1999, rating: 4.7, reviews: 74, image: image('photo-1570197788417-0e82375c9371'), description: 'Blend a fresh smoothie wherever the day takes you with a compact, travel-ready blender.', details: ['350 ml capacity', 'USB rechargeable', 'Compact travel design', 'Easy-clean cup'] },
  { id: 'led-desk-lamp', name: 'LED Desk Lamp', category: 'Living', price: 1799, originalPrice: 2299, rating: 4.6, reviews: 49, image: image('photo-1507473885765-e6ed057f782c'), description: 'A clean-lined desk lamp that brings warm, focused light to work and winding down.', details: ['Adjustable brightness', 'Warm and cool light modes', 'Space-saving footprint', 'Energy-efficient LED'] },
  { id: 'wireless-earbuds', name: 'Wireless Earbuds', category: 'Tech', price: 2199, originalPrice: 2799, rating: 4.8, reviews: 68, image: image('photo-1606220945770-b5b6c2c55bf1'), description: 'Easy-to-wear wireless earbuds made for calls, commutes and the soundtrack to your day.', details: ['Clear call quality', 'Pocket-sized charging case', 'Touch controls', 'USB-C charging'] },
  { id: 'bathroom-set', name: 'Bathroom Set (3 pcs)', category: 'Bathroom', price: 1399, originalPrice: 1799, rating: 4.7, reviews: 91, image: image('photo-1620626011761-996317b8d101'), description: 'Three thoughtful bathroom essentials that bring a quiet, spa-like feel to your daily routine.', details: ['Set of three', 'Soft-touch finish', 'Easy-care materials', 'Made for everyday use'] },
]

export const imageUrl = image
export const formatPrice = value => `₹${Number(value).toLocaleString('en-IN')}`
