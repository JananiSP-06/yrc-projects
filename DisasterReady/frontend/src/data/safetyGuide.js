/** General Before / During / After guidance. Used by the Safety Guide page and the backend seed generator. */
export const STAGES = [
  { id: 'before', title: 'Before a disaster', tone: 'bg-ocean-light', intro: 'Preparing early is the best way to stay safe.', points: [
    ['Prepare an emergency kit', 'Pack water, food, a first aid kit, a torch, a radio, medicines and documents.'],
    ['Identify safe places', 'Find the safest spots at home, school and work, and the nearest higher ground or shelter.'],
    ['Save emergency contacts', 'Write down 112 and the numbers of family, neighbours and your doctor.'],
    ['Know evacuation routes', 'Walk the route with your family so everyone can find it, even in the dark.'],
    ['Prepare a family communication plan', 'Pick a meeting point and a relative outside your area everyone can contact.'],
    ['Follow official weather alerts', 'Check IMD and Sachet, and listen to your local authority.'],
  ] },
  { id: 'during', title: 'During a disaster', tone: 'bg-coral-light', intro: 'Stay calm and think clearly.', points: [
    ['Stay calm', 'Take slow breaths. Calm people make better decisions.'],
    ['Follow official instructions', 'Listen to the radio, alerts and your local authority.'],
    ['Protect yourself first', 'You cannot help others if you are hurt.'],
    ['Avoid dangerous areas', 'Stay away from floodwater, damaged buildings, slopes, windows and wires.'],
    ['Help others only when it is safe', 'Call 112 for people who need rescue instead of taking risks.'],
  ] },
  { id: 'after', title: 'After a disaster', tone: 'bg-leaf-light', intro: 'Dangers can remain after the event is over.', points: [
    ['Avoid damaged structures', 'Do not go into cracked or leaning buildings until they are checked.'],
    ['Stay away from fallen electrical wires', 'Assume every wire is live. Tell the authorities.'],
    ['Use safe drinking water', 'Use bottled, boiled or treated water.'],
    ['Follow official instructions', 'Return home only when you are told it is safe.'],
    ['Seek medical help when needed', 'Get help for injuries, fever, vomiting, loose motions and breathing problems.'],
  ] },
];
