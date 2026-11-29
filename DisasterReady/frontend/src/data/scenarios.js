/**
 * "What Would You Do?" scenarios. Each has ONE safe answer. Advice matches the disaster guides.
 * `instead` says what to do if the choice was unsafe. `after` is what to do next.
 */
export const SCENARIOS = [
  {
    id: 'earthquake-classroom', disaster: 'earthquakes', title: 'Shaking in the classroom',
    question: 'You are inside your classroom when an earthquake starts. What should you do?',
    options: [
      { id: 'lift', text: 'Run to the lift and go downstairs.', safe: false, why: 'Lifts can stop working during an earthquake and trap you. Never use a lift while the ground is shaking.' },
      { id: 'dch', text: 'Drop, Cover and Hold On under a sturdy desk or table.', safe: true, why: 'This protects your head and body from falling objects. Stay there until the shaking stops.' },
      { id: 'run', text: 'Run outside as fast as you can.', safe: false, why: 'Running while the ground shakes can make you fall, and things can fall near doors and walls. Stay put until the shaking stops.' },
      { id: 'window', text: 'Stand next to a window and watch.', safe: false, why: 'Glass can break and cause injuries. Stay away from windows, mirrors and heavy objects that could fall.' },
    ],
    instead: 'Drop, Cover and Hold On under a sturdy desk or table.',
    after: "When the shaking stops, follow your teacher's instructions. Walk calmly down the stairs to the open assembly area and expect aftershocks.",
  },
  {
    id: 'flood-road', disaster: 'floods', title: 'Water across the road',
    question: 'You are walking home after heavy rain. The road ahead is covered by brown, fast-moving water. What should you do?',
    options: [
      { id: 'cross', text: 'Walk across quickly. It looks shallow.', safe: false, why: 'Floodwater can be deeper and faster than it looks. It can hide holes and open drains, and it can carry germs or electricity.' },
      { id: 'back', text: 'Turn back and find another way, or wait somewhere high and dry.', safe: true, why: 'Staying out of floodwater keeps you safe. Never walk or drive through it.' },
      { id: 'together', text: 'Hold hands with a friend and cross together.', safe: false, why: 'Even two people can be swept away. Fast water can knock an adult off their feet.' },
      { id: 'photo', text: 'Stand at the edge and take photos.', safe: false, why: 'Banks of fast water can give way, and the water keeps rising. Do not stay near it.' },
    ],
    instead: 'Turn around and find another way. Tell an adult, and call 112 if someone is in danger.',
    after: 'Keep away from flooded roads and from electric poles and wires. Take a higher, dry route home.',
  },
  {
    id: 'cyclone-calm', disaster: 'cyclones', title: 'The wind suddenly stops',
    question: 'A cyclone is passing your town. After hours of strong wind, everything suddenly goes quiet and the sun peeks out. What should you do?',
    options: [
      { id: 'outside', text: 'Go outside to check for damage.', safe: false, why: 'The calm may be the centre of the storm, called the eye. Strong winds return from the other side, often very suddenly.' },
      { id: 'stay', text: 'Stay inside until the authorities say it is safe.', safe: true, why: 'The danger is not over until officials say so. Keep listening to official updates.' },
      { id: 'beach', text: 'Go to the beach to see the sea.', safe: false, why: 'High waves and a storm surge can still reach the coast. Stay well away from the sea.' },
      { id: 'drive', text: 'Drive to a relative\u2019s house straight away.', safe: false, why: 'Roads can be blocked by trees and wires, and the winds can return while you are on the road.' },
    ],
    instead: 'Stay in a strong building, in a small inner room away from windows, and keep listening for official updates.',
    after: 'Come out only after the authorities announce the cyclone has passed. Watch for fallen wires and broken trees.',
  },
  {
    id: 'landslide-signs', disaster: 'landslides', title: 'Cracks on the hill',
    question: 'It has rained heavily for two days. From your house on a hill you notice new cracks in the ground, a leaning tree and muddy water in the stream. What should you do?',
    options: [
      { id: 'wait', text: 'Wait and see if it gets worse.', safe: false, why: 'These are warning signs. A landslide can come suddenly, so waiting is risky.' },
      { id: 'leave', text: 'Leave at once for stable ground away from the slope, and warn your neighbours and the authorities.', safe: true, why: 'Moving early, out of the slide\u2019s path, keeps you safe. Warning others can save lives. Call 112 if people are in danger.' },
      { id: 'upstairs', text: 'Stay home and move your things upstairs.', safe: false, why: 'Your belongings matter less than your safety. A landslide can destroy a house in moments.' },
      { id: 'stream', text: 'Walk down the valley along the stream.', safe: false, why: 'Streams and valleys are where mud and rocks flow. Move out of the path, to the side or to higher stable ground.' },
    ],
    instead: 'Leave at once. Go to stable ground out of the slide\u2019s path and warn others.',
    after: 'Stay away from the slope until experts say it is safe. More soil and rocks can fall.',
  },
  {
    id: 'heat-friend', disaster: 'heatwaves', title: 'A friend feels very hot',
    question: 'On a very hot afternoon, your friend is dizzy and confused and their skin feels very hot. What should you do?',
    options: [
      { id: 'play', text: 'Tell them to keep playing. They will cool down soon.', safe: false, why: 'Confusion with very hot skin can be heatstroke, which is an emergency. They need to stop and cool down.' },
      { id: 'cool', text: 'Move them to shade, cool them with wet cloths and fanning, and call 112.', safe: true, why: 'Heatstroke needs urgent medical help. Cooling the body while you wait helps.' },
      { id: 'drink', text: 'Make them drink a big glass of water right now.', safe: false, why: 'A confused person can choke. Do not give drinks to someone who is confused or unconscious. Call 112 and cool them.' },
      { id: 'car', text: 'Let them rest in a parked car with the windows closed.', safe: false, why: 'A parked car gets even hotter. Move them to shade or a cooler place.' },
    ],
    instead: 'Call 112, move them to shade and cool their body with wet cloths and a fan.',
    after: 'Stay with them until help arrives. Do not wait to see if it gets better.',
  },
  {
    id: 'lightning-field', disaster: 'thunderstorms-lightning', title: 'Thunder while playing outside',
    question: 'You are playing cricket in an open field and you hear thunder. What should you do?',
    options: [
      { id: 'tree', text: 'Shelter under the big tree at the edge of the field.', safe: false, why: 'Trees attract lightning, and standing under one is dangerous.' },
      { id: 'continue', text: 'Keep playing. The storm is far away.', safe: false, why: 'If you can hear thunder, you are close enough to be struck. Lightning can hit before the rain starts.' },
      { id: 'indoors', text: 'Go inside a strong building, or a hard-topped vehicle, right away.', safe: true, why: 'A strong building or hard-topped vehicle protects you. When thunder roars, go indoors.' },
      { id: 'hill', text: 'Climb the hill to watch the storm.', safe: false, why: 'Hilltops and open ground are the most dangerous places during a thunderstorm.' },
    ],
    instead: 'Go inside a strong building or a hard-topped vehicle with the windows closed.',
    after: 'Stay inside for 30 minutes after the last thunder before going out.',
  },
  {
    id: 'fire-smoke', disaster: 'building-fires', title: 'Smoke under the door',
    question: 'The fire alarm rings and smoke is coming under the door of your classroom on the second floor. What should you do?',
    options: [
      { id: 'lift', text: 'Take the lift to get down quickly.', safe: false, why: 'Lifts can stop and fill with smoke. Always use the stairs in a fire.' },
      { id: 'stairs', text: 'Stay low, cover your nose with a cloth and leave by the stairs with your class.', safe: true, why: 'Cleaner air is near the floor. Covering your nose helps, and the stairs are the safe way out.' },
      { id: 'bag', text: 'Go back to your desk to collect your bag.', safe: false, why: 'Belongings can be replaced. Never go back inside for them.' },
      { id: 'hide', text: 'Hide under your desk until it is over.', safe: false, why: 'Hiding keeps you in the building. Fire and smoke spread fast, so get out.' },
    ],
    instead: 'Touch the door with the back of your hand first. If it is hot, do not open it. Block the gaps with wet cloth, signal from a window and call 112. If it is cool, leave by the stairs.',
    after: 'Go to the meeting point, stay out of the building and tell the firefighters if anyone is missing.',
  },
  {
    id: 'tsunami-beach', disaster: 'tsunamis', title: 'The sea pulls back',
    question: 'You are on a beach on the east coast. The ground shakes strongly for a long time, then the sea pulls far back from the shore. What should you do?',
    options: [
      { id: 'look', text: 'Walk out onto the sand to look at the fish and shells.', safe: false, why: 'The sea pulling back can be a tsunami warning. The waves can return very fast and with great force.' },
      { id: 'move', text: 'Move inland or to higher ground at once, on foot if you can. Do not wait for a warning.', safe: true, why: 'Strong or long shaking near the coast, or a sea that pulls back, is a natural warning. Act at once.' },
      { id: 'wait', text: 'Wait for an official warning before you move.', safe: false, why: 'Near the coast there may not be time to wait. Natural signs are enough reason to leave.' },
      { id: 'room', text: 'Go back to your ground-floor room to get your things.', safe: false, why: 'Never go back for belongings. A tsunami can flood the ground floor within minutes.' },
    ],
    instead: 'Move inland or to higher ground right away, on foot if you can.',
    after: 'Stay on high ground. More waves can come for hours. Return only when the authorities say it is safe.',
  },
];
