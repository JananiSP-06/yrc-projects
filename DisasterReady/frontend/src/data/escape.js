/**
 * Emergency Escape Challenge. Every place here is made up. This is a learning game, not a navigation tool.
 * Map drawings and route lines live in components/illustrations/EscapeMaps.jsx (keyed by id).
 */
export const ESCAPES = [
  {
    id: 'school-fire', title: 'Sunrise School: fire in the lab', hazard: 'building-fires',
    story: 'The fire alarm is ringing. There is a fire in the science lab, and smoke is drifting into the corridor. You are in your classroom (marked YOU). Everyone must reach the Assembly Ground.',
    routes: [
      { id: 'A', text: 'Go left along the corridor to the west exit, then to the Assembly Ground.', safe: true, why: 'This route leads away from the fire and straight out to the Assembly Ground. Walk quickly, stay low if there is smoke, and do not stop for belongings.' },
      { id: 'B', text: 'Go right along the corridor, past the science lab, to the east exit.', safe: false, why: 'This passes right next to the fire and the smoke, and it leads away from the Assembly Ground. Never move towards a fire.' },
      { id: 'C', text: 'Walk to the lift lobby and take the lift down.', safe: false, why: 'Never use a lift in a fire. It can stop between floors and fill with smoke. It also takes you past the fire.' },
    ],
  },
  {
    id: 'village-flood', title: 'Rainpur village: the river is rising', hazard: 'floods',
    story: 'Heavy rain has made the river rise, and water is spilling over the banks. The authorities have asked everyone to move to the relief camp on Temple Hill. You are at the village (marked YOU).',
    routes: [
      { id: 'A', text: 'Cross the low bridge over the river to the market on the other side.', safe: false, why: 'The bridge is under fast water. Never walk or drive through floodwater, and avoid bridges covered by water.' },
      { id: 'B', text: 'Follow the path along the riverbank to the east.', safe: false, why: 'The riverbank is exactly where the water is rising and the ground may give way. Stay away from the river.' },
      { id: 'C', text: 'Take the uphill road to the relief camp on Temple Hill.', safe: true, why: 'Moving to higher ground early, by a road that stays away from the river, is the safe choice.' },
    ],
  },
  {
    id: 'bay-tsunami', title: 'Seabreeze Bay: strong shaking by the sea', hazard: 'tsunamis',
    story: 'You are at a beach cafe (marked YOU). The ground shook strongly for a long time, and now the sea has pulled far back from the shore. Move to safety on Green Hill.',
    routes: [
      { id: 'A', text: 'Walk along the beach road to the harbour, which is close.', safe: false, why: 'The harbour and the beach road are low and next to the sea. Move away from the coast, not along it.' },
      { id: 'B', text: 'Go inland and uphill to the shelter on Green Hill, on foot.', safe: true, why: 'Strong shaking and a sea that pulls back are natural warnings. Moving inland and uphill at once, on foot, is the safest choice.' },
      { id: 'C', text: 'Walk down onto the sand to see the sea from closer.', safe: false, why: 'This is the most dangerous choice. The sea can return very fast. Never go towards the water.' },
    ],
  },
];
