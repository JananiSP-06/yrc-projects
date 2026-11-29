/**
 * Disaster summary list used by the home page and Explore page.
 * TEMPORARY: from Stage 6 this comes from GET /api/disasters.
 * `slug` is the key that links a disaster to its illustration and detail page.
 */
export const CATEGORIES = {
  water: { label: 'Water-related', tone: 'ocean' },
  weather: { label: 'Weather-related', tone: 'sun' },
  geological: { label: 'Geological', tone: 'coral' },
  fire: { label: 'Fire-related', tone: 'rose' },
};

export const DISASTERS = [
  { slug: 'floods', name: 'Floods', category: 'water', summary: 'Too much water, too fast. Learn how to reach higher ground and stay safe.' },
  { slug: 'earthquakes', name: 'Earthquakes', category: 'geological', summary: 'When the ground shakes, Drop, Cover and Hold On.' },
  { slug: 'cyclones', name: 'Cyclones', category: 'weather', summary: 'Strong winds and heavy rain from the sea. Know your alerts and shelter.' },
  { slug: 'landslides', name: 'Landslides', category: 'geological', summary: 'Soil and rocks sliding down slopes, often after heavy rain.' },
  { slug: 'heatwaves', name: 'Heatwaves', category: 'weather', summary: 'Dangerous heat that can make anyone ill. Stay cool and hydrated.' },
  { slug: 'thunderstorms-lightning', name: 'Thunderstorms and Lightning', category: 'weather', summary: 'If thunder roars, go indoors. Find out how to stay safe from lightning.' },
  { slug: 'forest-fires', name: 'Forest Fires', category: 'fire', summary: 'Fires that spread through forests and fill the air with smoke.' },
  { slug: 'building-fires', name: 'Building Fires', category: 'fire', summary: 'Know how to spot danger, get out fast and call for help.' },
  { slug: 'droughts', name: 'Droughts', category: 'weather', summary: 'Long spells without enough rain. Every drop of water counts.' },
  { slug: 'tsunamis', name: 'Tsunamis', category: 'water', summary: 'Giant sea waves, often after an undersea earthquake. Move inland fast.' },
];
