import { DISTRICTS } from './districts.js';

/**
 * Regional awareness (NOT a risk-prediction tool). Only the example states named in the project brief are included,
 * and hazards only at state level. Districts (districts.js) are only a picker: no district-level hazard data is invented.
 */
export const AREAS = [
  { state: 'Assam', hazards: ['floods', 'landslides', 'earthquakes'], extra: 'Riverbank erosion along the Brahmaputra and other rivers is also a concern.', slugs: ['floods', 'earthquakes', 'landslides'] },
  { state: 'Gujarat', hazards: ['cyclones', 'floods', 'earthquakes'], extra: 'Coastal areas and the Kutch region need particular care.', slugs: ['cyclones', 'floods', 'earthquakes'] },
  { state: 'Kerala', hazards: ['floods', 'landslides', 'coastal hazards'], extra: 'Hilly areas can see landslides in heavy rain. Coastal areas can face rough seas.', slugs: ['floods', 'landslides', 'cyclones'] },
  { state: 'Odisha', hazards: ['cyclones', 'floods'], extra: 'Cyclone shelters and early evacuation are a key part of local preparedness.', slugs: ['cyclones', 'floods'] },
  { state: 'Tamil Nadu', hazards: ['cyclones', 'coastal flooding', 'floods', 'tsunami preparedness'], extra: 'The long coastline means coastal alerts matter. The 2004 tsunami hit parts of the coast.', slugs: ['cyclones', 'floods', 'tsunamis'] },
  { state: 'Uttarakhand', hazards: ['landslides', 'earthquakes'], extra: 'Hill roads and slopes can be dangerous in heavy rain.', slugs: ['landslides', 'earthquakes', 'forest-fires'] },
];

export const AREAS_WITH_DISTRICTS = AREAS.map((a) => ({ ...a, districts: DISTRICTS[a.state] || [] }));
