-- GENERATED FILE. Do not edit by hand: change the content in frontend/src/data and run  node tools/generate-seed.mjs
-- Seed version: content-v1. Loads once. Safe to run repeatedly. Explicit ids keep every row linked to its parent.

INSERT IGNORE INTO disasters (name, slug, description, category, illustration_url)
SELECT * FROM (
SELECT 'Floods' AS name, 'floods' AS slug, 'Too much water, too fast. Learn how to reach higher ground and stay safe.' AS description, 'WATER' AS category, 'svg:floods' AS illustration_url
UNION ALL SELECT 'Earthquakes', 'earthquakes', 'When the ground shakes, Drop, Cover and Hold On.', 'GEOLOGICAL', 'svg:earthquakes'
UNION ALL SELECT 'Cyclones', 'cyclones', 'Strong winds and heavy rain from the sea. Know your alerts and shelter.', 'WEATHER', 'svg:cyclones'
UNION ALL SELECT 'Landslides', 'landslides', 'Soil and rocks sliding down slopes, often after heavy rain.', 'GEOLOGICAL', 'svg:landslides'
UNION ALL SELECT 'Heatwaves', 'heatwaves', 'Dangerous heat that can make anyone ill. Stay cool and hydrated.', 'WEATHER', 'svg:heatwaves'
UNION ALL SELECT 'Thunderstorms and Lightning', 'thunderstorms-lightning', 'If thunder roars, go indoors. Find out how to stay safe from lightning.', 'WEATHER', 'svg:thunderstorms-lightning'
UNION ALL SELECT 'Forest Fires', 'forest-fires', 'Fires that spread through forests and fill the air with smoke.', 'FIRE', 'svg:forest-fires'
UNION ALL SELECT 'Building Fires', 'building-fires', 'Know how to spot danger, get out fast and call for help.', 'FIRE', 'svg:building-fires'
UNION ALL SELECT 'Droughts', 'droughts', 'Long spells without enough rain. Every drop of water counts.', 'WEATHER', 'svg:droughts'
UNION ALL SELECT 'Tsunamis', 'tsunamis', 'Giant sea waves, often after an undersea earthquake. Move inland fast.', 'WATER', 'svg:tsunamis'
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO disaster_sections (id, disaster_id, section_type, title, content, display_order)
SELECT * FROM (
SELECT 1 AS id, (SELECT id FROM disasters WHERE slug = 'floods') AS disaster_id, 'KEY_MESSAGE' AS section_type, 'Most important message' AS title, '"Never walk or drive through floodwater."' AS content, 1 AS display_order
UNION ALL SELECT 2, (SELECT id FROM disasters WHERE slug = 'floods'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A flood happens when water covers land that is normally dry. A river flood rises slowly over days. A flash flood arrives within hours, often after very heavy rain.","why":"Too much water arrives in one place, faster than the ground, drains and rivers can carry it away.","causes":["Heavy or non-stop rain","Rivers overflowing their banks","Water released from dams, or a broken embankment","Storm surge and heavy rain from cyclones","Blocked drains and building over natural water paths in cities"],"effects":["People, animals and vehicles can be swept away","Homes, roads, crops and electricity are damaged","Water and food become dirty and can spread illness","Families may have to leave home for many days"],"areas":["Assam and the Brahmaputra valley","Bihar and the Ganga plains","West Bengal","Odisha river deltas and coast","Kerala","Parts of Tamil Nadu, Andhra Pradesh and Gujarat","Big cities with poor drainage during heavy rain"],"how":["Heavy rain falls, or a dam or river overflows","Water spills over its banks and runs across land and roads","Water rises in streets and homes, sometimes very fast"]}', 2
UNION ALL SELECT 3, (SELECT id FROM disasters WHERE slug = 'floods'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Some floods give days of notice. Flash floods can come with very little warning, especially in hills and near rivers.","signs":["Heavy-rain or flood alerts from IMD or your local authority","Rivers, streams or drains rising fast or turning muddy","Water entering low-lying streets","Announcements about water being released from a dam","Sudden loud noise of rushing water in a stream or dry riverbed"]}', 3
UNION ALL SELECT 4, (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE', 'Get ready', '["Find out if your home or school is in a flood-prone area.","Find the nearest higher ground and the safest way to reach it.","Practise your family plan so everyone knows where to go."]', 4
UNION ALL SELECT 5, (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE', 'Supplies', '["Keep your emergency kit where you can reach it quickly.","Store drinking water and ready-to-eat food.","Keep important papers in waterproof covers."]', 5
UNION ALL SELECT 6, (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE', 'Protect your home and family', '["Move valuables and electrical items to higher places.","Know where your main electricity switch is.","Plan for children, older people, anyone who needs help, and pets."]', 6
UNION ALL SELECT 7, (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE', 'Watch for alerts', '["Check IMD and Sachet alerts when heavy rain is expected.","Keep a battery radio, and a charged phone with a power bank.","Write down emergency contacts, including 112."]', 7
UNION ALL SELECT 8, (SELECT id FROM disasters WHERE slug = 'floods'), 'DURING', 'During the disaster', '[{"text":"Move to higher ground early when you are told to, or when water starts to rise. Do not wait.","key":true},{"text":"Never walk, swim or drive through floodwater. Fast water can knock you down, and vehicles can be swept away.","key":true},{"text":"Stay away from bridges and low roads covered by water."},{"text":"Keep away from electric poles, wires and anything electrical near water. Switch off the main power only if the switch is dry and you are not standing in water."},{"text":"Listen to the radio or official alerts, and follow evacuation orders."},{"text":"Take your emergency kit and help children and older people."},{"text":"If you are trapped, go to the highest safe floor or roof, signal for help and call 112. Do not go into the water to look for help."}]', 8
UNION ALL SELECT 9, (SELECT id FROM disasters WHERE slug = 'floods'), 'AFTER', 'Returning safely', '["Go home only when the authorities say it is safe.","Stay out of floodwater. It can hide sharp objects, open drains and dirt.","Keep away from damaged buildings and fallen wires.","Do not use switches or electrical appliances until an electrician has checked them."]', 9
UNION ALL SELECT 10, (SELECT id FROM disasters WHERE slug = 'floods'), 'AFTER', 'Water, food and health', '["Drink only safe water: bottled, boiled or treated as health authorities advise.","Throw away food that touched floodwater.","Wear boots and gloves when cleaning. Watch out for snakes and insects.","Wash hands often with soap and safe water.","See a doctor for injuries, fever, vomiting or loose motions."]', 10
UNION ALL SELECT 11, (SELECT id FROM disasters WHERE slug = 'floods'), 'AFTER', 'Helping others', '["Check on neighbours, older people and children if it is safe.","Call 112 or the local authorities for people who need rescue. Do not enter deep water yourself."]', 11
UNION ALL SELECT 12, (SELECT id FROM disasters WHERE slug = 'floods'), 'NEVER', 'Things you should NEVER do', '["Walk, swim or drive through floodwater","Touch electric wires, switches or appliances while wet or standing in water","Drink floodwater or eat food that touched it","Ignore an evacuation order or go back for belongings during the flood","Go to watch the flood or take selfies near fast water","Let children play in floodwater"]', 12
UNION ALL SELECT 13, (SELECT id FROM disasters WHERE slug = 'floods'), 'CHECKLIST', 'Floods emergency checklist', '["I know my nearest higher ground and the route to it","Emergency kit is packed and easy to reach","Drinking water and ready-to-eat food are stored","Documents are in waterproof covers","Phone is charged and a power bank is ready","Family meeting point is agreed","I know where the main electricity switch is","I check IMD and Sachet alerts in heavy rain"]', 13
UNION ALL SELECT 14, (SELECT id FROM disasters WHERE slug = 'floods'), 'RELATED', 'Related disaster guides', '["cyclones","landslides","tsunamis"]', 14
UNION ALL SELECT 15, (SELECT id FROM disasters WHERE slug = 'floods'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 15
UNION ALL SELECT 16, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'KEY_MESSAGE', 'Most important message', '"When the ground shakes: Drop, Cover and Hold On."', 1
UNION ALL SELECT 17, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"An earthquake is sudden shaking of the ground. It can last from a few seconds to a minute or more.","why":"Deep underground, huge slabs of rock called plates keep pushing against each other. When the stress builds up and the rock suddenly slips, the energy shakes the ground.","causes":["Movement of the Earth''s plates along cracks called faults","The Indian plate pushing north into the Eurasian plate, which also builds the Himalayas","Other causes, such as volcanoes, are less common in India"],"effects":["Weak buildings, bridges and walls can fall","Falling objects and broken glass can injure people","It can set off landslides, fires, gas leaks and, near the sea, tsunamis","Roads, water pipes, electricity and phone lines can be damaged"],"areas":["The Himalayan belt, including Jammu and Kashmir, Himachal Pradesh and Uttarakhand","North-East India","The Kutch region of Gujarat","The Andaman and Nicobar Islands","India is divided into earthquake zones, and a large part of the country has some risk"],"how":["Rock plates press against each other and stress builds up","The rock suddenly slips along a fault","Shaking waves travel through the ground to the surface"]}', 2
UNION ALL SELECT 18, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Earthquakes cannot be predicted. There is usually no warning, so being prepared all the time is the best protection.","signs":["There is no reliable sign before a big earthquake","A small shake can sometimes be followed by a bigger one, so treat every shake seriously","After a big earthquake, aftershocks are common"]}', 3
UNION ALL SELECT 19, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE', 'Prepare', '["Learn Drop, Cover and Hold On and practise it at home and school.","Find the safest spots in each room, such as under a sturdy table away from windows.","Know two ways out of every room and building."]', 4
UNION ALL SELECT 20, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE', 'Secure your home', '["Fix tall, heavy furniture like cupboards and bookshelves to the wall.","Keep heavy things on low shelves.","Move beds away from windows and heavy hanging items.","Learn how to switch off electricity, water and gas.","Ask a qualified engineer whether your building is built to earthquake-safe standards."]', 5
UNION ALL SELECT 21, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE', 'Supplies and family', '["Keep your emergency kit ready.","Agree on a family meeting point outside.","Save emergency contacts, including 112.","Plan for children, older people and pets."]', 6
UNION ALL SELECT 22, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE', 'Stay informed', '["Learn about earthquake risk in your area from your state authority.","Keep a battery radio for news after a quake."]', 7
UNION ALL SELECT 23, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'DURING', 'During the disaster', '[{"text":"DROP down onto your hands and knees.","key":true},{"text":"COVER your head and neck under a sturdy table or desk. If there is none, cover your head with your arms next to an inside wall, away from windows.","key":true},{"text":"HOLD ON to the table leg and move with it until the shaking stops.","key":true},{"text":"Stay where you are. Do not run outside while the ground is shaking."},{"text":"Stay away from windows, mirrors, heavy furniture and anything that can fall."},{"text":"Do not use lifts."},{"text":"Outdoors: move to an open area away from buildings, trees, streetlights and wires, then Drop, Cover and Hold On."},{"text":"In a vehicle: stop in a clear place away from bridges, flyovers and wires, and stay inside until the shaking stops."},{"text":"Near the coast, if the shaking was strong or long, move to higher ground right after it stops."}]', 8
UNION ALL SELECT 24, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'AFTER', 'Right after the shaking', '["Expect aftershocks. Drop, Cover and Hold On each time.","Check yourself and others for injuries. Give first aid if you know how, and call 112 for serious injuries.","Leave damaged buildings carefully by the stairs and stay out until experts say they are safe.","Keep away from broken glass and fallen wires."]', 9
UNION ALL SELECT 25, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'AFTER', 'Gas, fire and utilities', '["If you smell gas, open windows, leave, and do not use switches, matches or lighters.","Switch off the main electricity and gas only if it is safe to do so.","Use text messages instead of calls where you can, to keep phone lines free."]', 10
UNION ALL SELECT 26, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'AFTER', 'Helping safely', '["Do not enter damaged buildings to look for people. Tell the rescuers where they are.","Listen to the radio and follow instructions from the authorities."]', 11
UNION ALL SELECT 27, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'NEVER', 'Things you should NEVER do', '["Run outside or onto balconies while the ground is shaking","Use a lift during or right after an earthquake","Rely on a doorway for cover. Use one only if it is very close and you know it is strongly supported. A sturdy table is better cover","Light a match, candle or switch if you smell gas","Go back into a damaged building","Spread rumours or unverified predictions"]', 12
UNION ALL SELECT 28, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'CHECKLIST', 'Earthquakes emergency checklist', '["I have practised Drop, Cover and Hold On","Tall furniture is fixed to the walls","Heavy items are on low shelves","I know the safe spot in each room","I know how to switch off electricity, water and gas","Emergency kit is ready","Family meeting point outside is agreed","Emergency contacts, including 112, are saved"]', 13
UNION ALL SELECT 29, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'RELATED', 'Related disaster guides', '["tsunamis","landslides","building-fires"]', 14
UNION ALL SELECT 30, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'EXTRA', 'Illustrated guide', '{"guide":"dch"}', 15
UNION ALL SELECT 31, (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"}]', 16
UNION ALL SELECT 32, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'KEY_MESSAGE', 'Most important message', '"Follow official cyclone alerts. Go to a shelter when you are told to."', 1
UNION ALL SELECT 33, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A cyclone is a huge spinning storm that forms over warm sea water. It brings very strong winds, heavy rain and high sea waves.","why":"Warm sea water makes moist air rise and form giant storm clouds. The spinning of the Earth makes these clouds swirl. The storm grows stronger while it stays over warm water.","causes":["Very warm sea water","Moist air rising quickly and forming thunderclouds","The Earth''s spin makes the storm rotate","It weakens after reaching land, but can still do great damage"],"effects":["Strong winds break trees, poles, roofs and weak houses","Heavy rain causes floods and landslides","A storm surge pushes sea water onto the coast","Electricity, phone lines, roads and boats are damaged"],"areas":["East coast: Odisha, West Bengal, Andhra Pradesh, Tamil Nadu and Puducherry","West coast: Gujarat, Maharashtra, Goa, Karnataka and Kerala","The Andaman and Nicobar Islands"],"how":["Warm sea water heats the air above it","Moist air rises and forms a spinning storm","The storm moves toward the coast with wind, rain and high waves"]}', 2
UNION ALL SELECT 34, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Cyclones are tracked by satellites and radar, so official warnings usually come well ahead. Always follow IMD and your local authority.","signs":["IMD cyclone watch, alert and warning bulletins","IMD colour-coded warnings: yellow means be aware, orange means be prepared, red means take action","Rough sea, rising wind and heavy rain","Announcements from the district authority, by radio or loudspeaker"]}', 3
UNION ALL SELECT 35, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE', 'Prepare', '["Find your nearest cyclone shelter and the route to it.","Practise your family plan.","Fishing families: do not go to sea after a warning and follow harbour instructions."]', 4
UNION ALL SELECT 36, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE', 'Secure your home', '["Repair loose roof sheets, doors and windows.","Trim weak tree branches near the house.","Tie down or bring in loose things like pots, boards and bicycles."]', 5
UNION ALL SELECT 37, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE', 'Supplies', '["Keep your emergency kit, drinking water and dry food ready.","Charge phones and power banks.","Keep a torch, battery radio, medicines and documents in waterproof covers."]', 6
UNION ALL SELECT 38, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE', 'Stay informed', '["Check IMD bulletins and alerts on Sachet.","Save emergency contacts, including 112.","Follow evacuation orders from the authorities."]', 7
UNION ALL SELECT 39, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'DURING', 'During the disaster', '[{"text":"If the authorities tell you to evacuate, go to the cyclone shelter right away.","key":true},{"text":"Stay indoors in a strong building. Keep away from windows and glass doors.","key":true},{"text":"Close doors and windows. Stay in a small inner room if you can."},{"text":"Switch off electricity and gas if you are told to, or if water enters your home."},{"text":"Listen to the radio for updates."},{"text":"If the wind suddenly drops, do not go outside. It may be the calm centre of the storm, and strong winds will return.","key":true},{"text":"Stay away from the coast, beaches and rivers."}]', 8
UNION ALL SELECT 40, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'AFTER', 'Wait for the all-clear', '["Stay inside until officials say the cyclone has passed and it is safe.","Return home only after official clearance.","Keep away from fallen wires, broken trees and damaged buildings."]', 9
UNION ALL SELECT 41, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'AFTER', 'Health and water', '["Drink only safe water, boiled or treated.","Avoid floodwater.","Get medical help for injuries."]', 10
UNION ALL SELECT 42, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'AFTER', 'Help and report', '["Check on neighbours, especially older people.","Report damaged roads, wires and buildings to the authorities.","Do not go sightseeing in affected areas."]', 11
UNION ALL SELECT 43, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'NEVER', 'Things you should NEVER do', '["Go to the beach or coast to watch the storm","Step outside when the wind suddenly drops","Ignore or delay an evacuation order","Shelter under trees, hoardings or weak sheds","Go fishing or out to sea after a warning","Touch fallen electric wires","Trust unverified messages. Use official sources"]', 12
UNION ALL SELECT 44, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'CHECKLIST', 'Cyclones emergency checklist', '["I know my nearest cyclone shelter and the route","Emergency kit is ready","Phones and power banks are charged","Torch and radio have spare batteries","Doors and windows are checked","Loose objects are tied down or inside","Drinking water and dry food are stored","Documents are in waterproof covers"]', 13
UNION ALL SELECT 45, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'RELATED', 'Related disaster guides', '["floods","tsunamis","thunderstorms-lightning"]', 14
UNION ALL SELECT 46, (SELECT id FROM disasters WHERE slug = 'cyclones'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 15
UNION ALL SELECT 47, (SELECT id FROM disasters WHERE slug = 'landslides'), 'KEY_MESSAGE', 'Most important message', '"If you see warning signs on a slope, move away right away."', 1
UNION ALL SELECT 48, (SELECT id FROM disasters WHERE slug = 'landslides'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A landslide is when soil, rocks and mud slide down a slope. It can be slow or very fast.","why":"Water makes soil heavy and slippery. Steep slopes cannot hold it any more. Shaking from earthquakes, or cutting into slopes, can also set it off.","causes":["Heavy or long-lasting rain that soaks the soil","Earthquakes","Cutting slopes for roads and buildings","Cutting trees, whose roots hold soil together","Blocked or missing drains"],"effects":["Houses and roads can be buried or blocked","People can be hurt or trapped","Villages can get cut off","Rivers can get blocked and flood downstream"],"areas":["Himalayan states such as Uttarakhand, Himachal Pradesh, Sikkim and Jammu and Kashmir","The hills of North-East India","The Western Ghats, such as Kerala, Karnataka, Maharashtra and the Nilgiris in Tamil Nadu","Parts of the Eastern Ghats"],"how":["Heavy rain soaks a steep slope","The soil gets heavy and loses its grip","Soil and rocks slide down, sometimes without much notice"]}', 2
UNION ALL SELECT 49, (SELECT id FROM disasters WHERE slug = 'landslides'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Some landslides happen suddenly, but many give signs first. Take every sign seriously.","signs":["New cracks in the ground, roads, walls or floors","Trees, poles or fences leaning or tilting","Doors and windows suddenly sticking","New springs, wet patches or muddy water coming out of a slope","A stream suddenly turning muddy, or its water level suddenly dropping","A rumbling sound, or small rocks and soil falling","Heavy-rain alerts for hill areas"]}', 3
UNION ALL SELECT 50, (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE', 'Know your area', '["Find out if your home is on or near a steep slope or an old landslide path.","Learn the safe route and a safe place away from slopes.","Ask local experts before building on a slope."]', 4
UNION ALL SELECT 51, (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE', 'Protect your home', '["Keep drains and channels clear so water flows away from slopes.","Do not block natural streams.","Tell your local authority about new cracks or leaning trees.","Plant grass and trees on slopes when experts advise it."]', 5
UNION ALL SELECT 52, (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE', 'Supplies and plan', '["Keep your emergency kit and documents ready.","Agree on a family meeting point on safe, stable ground.","Save emergency contacts, including 112."]', 6
UNION ALL SELECT 53, (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE', 'Watch alerts', '["Follow IMD heavy-rainfall warnings.","Be ready to leave during long, heavy rain.","Follow instructions from the local authority."]', 7
UNION ALL SELECT 54, (SELECT id FROM disasters WHERE slug = 'landslides'), 'DURING', 'During the disaster', '[{"text":"If you are told to leave, or you see warning signs, go at once to a safe place away from the slope.","key":true},{"text":"Move out of the slide''s path, to the side or to higher, stable ground. Do not run down the valley ahead of it.","key":true},{"text":"Listen for unusual sounds like rumbling or cracking trees."},{"text":"Do not cross bridges or streams if mud or rocks are coming."},{"text":"If you cannot escape, curl into a tight ball and protect your head.","key":true},{"text":"Stay away from roads below steep slopes during heavy rain."},{"text":"Warn your neighbours and call 112."}]', 8
UNION ALL SELECT 55, (SELECT id FROM disasters WHERE slug = 'landslides'), 'AFTER', 'Stay safe', '["Stay away from the slide area. More soil and rocks can fall.","Do not go back home until officials say it is safe.","Avoid damaged roads and bridges.","Watch for flooding downstream, because slides can block streams."]', 9
UNION ALL SELECT 56, (SELECT id FROM disasters WHERE slug = 'landslides'), 'AFTER', 'Helping safely', '["Tell rescuers about trapped people. Do not walk onto the slide.","Check on neighbours from a safe place.","Give first aid for injuries and call 112."]', 10
UNION ALL SELECT 57, (SELECT id FROM disasters WHERE slug = 'landslides'), 'AFTER', 'Recovery', '["Ask a qualified expert to check your home and slope.","Repair drains and replant the slope so water can flow away safely."]', 11
UNION ALL SELECT 58, (SELECT id FROM disasters WHERE slug = 'landslides'), 'NEVER', 'Things you should NEVER do', '["Stay near a slope during heavy rain after being told to leave","Ignore new cracks, leaning trees or muddy streams","Walk or drive under steep slopes in heavy rain","Go onto a slide area to watch or help. More may fall","Go back for belongings","Cross a stream with fast, muddy water"]', 12
UNION ALL SELECT 59, (SELECT id FROM disasters WHERE slug = 'landslides'), 'CHECKLIST', 'Landslides emergency checklist', '["I know if my home is near a steep slope","I know the safe route and safe place","Drains near my home are kept clear","Emergency kit is ready","I check heavy-rain alerts","Family meeting point is agreed","I know the warning signs","Emergency contacts are saved"]', 13
UNION ALL SELECT 60, (SELECT id FROM disasters WHERE slug = 'landslides'), 'RELATED', 'Related disaster guides', '["floods","earthquakes","cyclones"]', 14
UNION ALL SELECT 61, (SELECT id FROM disasters WHERE slug = 'landslides'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 15
UNION ALL SELECT 62, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'KEY_MESSAGE', 'Most important message', '"Drink water often, stay cool, and get urgent help for suspected heatstroke."', 1
UNION ALL SELECT 63, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A heatwave is a long spell of dangerously hot weather, much hotter than normal for that place. IMD issues heatwave warnings.","why":"Hot, dry air sits over a region for days with little rain and few clouds, so the temperature keeps climbing.","causes":["Hot, dry winds from the land","Little rain and few clouds","A late monsoon","Cities holding heat in concrete and roads"],"effects":["Heat exhaustion and heatstroke","Dehydration, which means the body loses too much water","Water and electricity shortages","Hardship for crops, animals and outdoor workers","Higher risk for children, older people, pregnant women and people who work outside"],"areas":["North, central and western India, such as Rajasthan, Delhi, Uttar Pradesh, Madhya Pradesh, Gujarat, Punjab and Haryana","Vidarbha in Maharashtra","Parts of Odisha, Telangana and Andhra Pradesh"],"how":["The sun heats dry land for many days","Hot air stays trapped, with no rain","The body cannot cool down fast enough and becomes ill"]}', 2
UNION ALL SELECT 64, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Heatwaves can be forecast. IMD issues heat alerts ahead of time, so check them in hot months.","signs":["IMD heat alerts and colour-coded warnings","Hot, dry winds and temperatures much higher than usual","Advisories from your local authority","Feeling very tired, dizzy or thirsty"]}', 3
UNION ALL SELECT 65, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'BEFORE', 'Prepare', '["Check IMD forecasts in the hot months.","Plan outdoor work and travel for early morning or evening.","Know where to find shade, water and cool places nearby."]', 4
UNION ALL SELECT 66, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'BEFORE', 'Home and supplies', '["Keep ORS packets, drinking water and a thermometer at home.","Use curtains or shades, and keep rooms ventilated.","Keep light, loose cotton clothes ready."]', 5
UNION ALL SELECT 67, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'BEFORE', 'Family', '["Plan how you will check on older people, babies and anyone who is ill.","Teach children to drink water often.","Plan shade and fresh water for pets."]', 6
UNION ALL SELECT 68, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'DURING', 'During the disaster', '[{"text":"Drink water often, even if you are not thirsty.","key":true},{"text":"Stay indoors in the hottest part of the day, roughly noon to 3 pm.","key":true},{"text":"Wear light-coloured, loose cotton clothes. Cover your head with a cloth, cap or umbrella."},{"text":"Take ORS, lassi, torani (rice water), lemon water or buttermilk. Avoid alcohol, tea, coffee and fizzy drinks."},{"text":"Rest in the shade. Avoid heavy work outdoors. Wear footwear when you go out, and avoid cooking in the hottest hours. If you must cook, open doors and windows."},{"text":"Never leave children or pets in a parked vehicle.","key":true},{"text":"If someone may have heatstroke, call 112 at once and start cooling them while you wait.","key":true}]', 7
UNION ALL SELECT 69, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'AFTER', 'Recover', '["Keep drinking fluids and resting for a day or two.","Watch for symptoms coming back.","Return to normal activity slowly."]', 8
UNION ALL SELECT 70, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'AFTER', 'Help others', '["Check on neighbours and older people.","See a doctor if someone does not recover quickly.","Share shade and clean drinking water with people who work outdoors."]', 9
UNION ALL SELECT 71, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'NEVER', 'Things you should NEVER do', '["Leave children or pets in a parked car","Wait until you feel thirsty to drink","Do hard exercise or work outdoors at midday","Ignore dizziness, headache or confusion","Give drinks to someone who is unconscious or very confused","Treat suspected heatstroke at home. It is an emergency"]', 10
UNION ALL SELECT 72, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'CHECKLIST', 'Heatwaves emergency checklist', '["ORS packets are at home","Water bottles are ready","Light cotton clothes and a cap or umbrella are ready","I know cool places nearby","I check IMD heat alerts","I have a plan to check on older neighbours","Outdoor work is planned for early morning","Pets have shade and water"]', 11
UNION ALL SELECT 73, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'RELATED', 'Related disaster guides', '["droughts","forest-fires","thunderstorms-lightning"]', 12
UNION ALL SELECT 74, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'EXTRA', 'Illustrated guide', '{"guide":"heat"}', 13
UNION ALL SELECT 75, (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 14
UNION ALL SELECT 76, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'KEY_MESSAGE', 'Most important message', '"When thunder roars, go indoors. Stay in for 30 minutes after the last thunder."', 1
UNION ALL SELECT 77, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A thunderstorm brings thunder, lightning and often heavy rain, strong wind or hail. Lightning is a giant spark of electricity between clouds, or between a cloud and the ground.","why":"Ice and water drops bumping around inside tall storm clouds build up electric charge. When the charge gets too big, it jumps as lightning. Thunder is the sound of that spark heating the air.","causes":["Warm, moist air rising quickly into tall clouds","Electric charge building up inside storm clouds","Lightning taking the easiest path to the ground, often through the tallest object"],"effects":["Lightning can seriously injure or kill people and animals","It can start fires and damage electrical equipment and buildings","Strong winds and hail can damage crops and houses","Heavy rain can cause flooding"],"areas":["Many states, especially in the pre-monsoon and monsoon months","Bihar, Jharkhand, Odisha, West Bengal, Uttar Pradesh, Madhya Pradesh and Maharashtra often see lightning","Farmers, herders and others who work outdoors face a higher risk"],"how":["Warm air rises and builds a tall storm cloud","Electric charge builds up inside the cloud","Lightning jumps and thunder rumbles"]}', 2
UNION ALL SELECT 78, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Storms often give signs, but lightning can strike well before the rain starts, and a long way from the storm.","signs":["Dark, tall clouds and a rising wind","Thunder. If you can hear it, you are close enough to be struck","IMD thunderstorm and lightning alerts","Hair standing up or skin tingling. Lightning may be about to strike very close, so get low and move away fast"]}', 3
UNION ALL SELECT 79, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'BEFORE', 'Plan', '["Check weather alerts before going out, especially in the monsoon and pre-monsoon.","Decide where you will shelter, such as a strong building or a hard-topped vehicle.","Plan outdoor work and games so you can get inside quickly."]', 4
UNION ALL SELECT 80, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'BEFORE', 'Protect your home', '["Trim tree branches that could fall on the house.","Ask an electrician about surge protection and lightning protection for tall buildings.","Know how to unplug appliances safely."]', 5
UNION ALL SELECT 81, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'BEFORE', 'Family', '["Teach children: When thunder roars, go indoors.","Agree on a place where everyone will gather.","Keep a torch ready for power cuts."]', 6
UNION ALL SELECT 82, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'DURING', 'During the disaster', '[{"text":"Go inside a strong building, or a hard-topped vehicle with the windows closed.","key":true},{"text":"Stay away from windows, doors, metal pipes and taps. Do not take a bath or shower."},{"text":"Unplug appliances if you can do it before the storm is close. Avoid wired phones."},{"text":"Outdoors: stay away from trees, poles, hilltops, open fields, metal fences and water.","key":true},{"text":"Do not shelter under a lone tree."},{"text":"If you are stuck in the open, crouch low on the balls of your feet with feet together and head down. Do not lie flat. This lowers the risk but does not make you safe."},{"text":"Get out of ponds, pools, lakes and the sea at the first thunder."},{"text":"Wait 30 minutes after the last thunder before going outside.","key":true}]', 7
UNION ALL SELECT 83, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'AFTER', 'If someone is struck by lightning', '["Call 112 at once.","A person struck by lightning does not carry an electric charge. It is safe to help them.","If they are not breathing and you are trained, start CPR and keep going until help arrives.","Cover burns loosely with a clean cloth.","Move them to safety only if the area is still dangerous."]', 8
UNION ALL SELECT 84, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'AFTER', 'Stay safe', '["Stay away from fallen wires and flooded areas.","Check for fire or damage at home and call 112 if needed.","Check on your neighbours."]', 9
UNION ALL SELECT 85, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'NEVER', 'Things you should NEVER do', '["Shelter under a tree","Stay in open fields, on hilltops or near water","Use wired phones or plugged-in appliances","Take a shower or touch taps during a storm","Hold metal tools or umbrellas in the open","Go back outside right after the last thunder"]', 10
UNION ALL SELECT 86, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'CHECKLIST', 'Thunderstorms and Lightning emergency checklist', '["I know my safe shelter","I check weather alerts before going out","Children know: when thunder roars, go indoors","A torch is ready for power cuts","Appliances can be unplugged easily","Trees near my home are trimmed","I plan to leave open areas early","I know basic first aid and CPR steps"]', 11
UNION ALL SELECT 87, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'RELATED', 'Related disaster guides', '["cyclones","floods","forest-fires"]', 12
UNION ALL SELECT 88, (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 13
UNION ALL SELECT 89, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'KEY_MESSAGE', 'Most important message', '"Never light fires in forests. Report smoke or fire to the forest department or 112 at once."', 1
UNION ALL SELECT 90, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A forest fire is a fire that burns forest, grass or bushes. It can spread fast, especially in dry weather.","why":"Dry leaves, grass and wood burn easily. Wind, heat and slopes help the flames spread.","causes":["Most are started by people: careless campfires, cigarettes, burning waste or farm stubble","Sometimes lightning","Hot, dry, windy weather makes fires spread","Fires move faster uphill and with the wind, and flying embers can start new fires ahead"],"effects":["Plants, animals and their homes are lost","Smoke harms breathing and eyes, even far away","Villages and roads near forests can be threatened","Burnt slopes can cause landslides and floods later"],"areas":["Forests in Himalayan states such as Uttarakhand and Himachal Pradesh","Central India, such as Madhya Pradesh, Chhattisgarh, Odisha and Maharashtra","Hills in the North-East, and forests in Telangana, Andhra Pradesh and Karnataka","Most often in the dry months before the monsoon"],"how":["Dry leaves and grass lie on the ground","A spark from a careless act or lightning starts a fire","Wind and slopes push the flames, and smoke fills the air"]}', 2
UNION ALL SELECT 91, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Forest fires are more likely when it is hot, dry and windy. A fire can start suddenly.","signs":["The smell of smoke, haze or falling ash","Fire-danger alerts or warnings from the forest department","Hot, dry, windy weather after a long dry spell"]}', 3
UNION ALL SELECT 92, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE', 'Prevent fires', '["Never leave a campfire. Put it out fully with water and check that it is cool.","Do not throw away cigarettes or matches in dry areas.","Do not burn waste or farm stubble near forests.","Follow the rules when you visit a forest."]', 4
UNION ALL SELECT 93, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE', 'Protect homes near forests', '["Clear dry leaves, grass and branches around the house.","Keep a water supply ready.","Store firewood and fuel away from the house."]', 5
UNION ALL SELECT 94, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE', 'Plan', '["Know your evacuation route and meeting point.","Keep your emergency kit and masks ready.","Save the forest department contact and 112."]', 6
UNION ALL SELECT 95, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE', 'Community', '["Join local fire-prevention groups.","Learn how to report a fire quickly, with the exact place."]', 7
UNION ALL SELECT 96, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'DURING', 'During the disaster', '[{"text":"Report the fire right away to the forest department or 112, and say where it is.","key":true},{"text":"If you are told to evacuate, leave early. Do not wait.","key":true},{"text":"Move away from the fire, toward roads, cleared land or a river. Fire moves fast uphill, so do not flee uphill."},{"text":"Cover your nose and mouth with a damp cloth, or wear a mask, to reduce smoke."},{"text":"Close doors and windows. Stay indoors only if you are told to shelter."},{"text":"Do not try to fight a large fire. Leave it to trained firefighters.","key":true},{"text":"In a vehicle, drive carefully with lights on and windows up. Do not drive into thick smoke."}]', 8
UNION ALL SELECT 97, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'AFTER', 'Stay safe', '["Return only when officials say it is safe.","Watch for falling trees, hot ground and small fires that restart.","Keep away from burnt areas. Ash and hot spots remain."]', 9
UNION ALL SELECT 98, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'AFTER', 'Health', '["Wear a mask and stay indoors with windows closed while smoke is in the air.","See a doctor if you cough, wheeze, have trouble breathing or have burns.","Ash can pollute water sources, so use safe drinking water."]', 10
UNION ALL SELECT 99, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'AFTER', 'Help', '["Follow forest department instructions.","Report any fire that starts again."]', 11
UNION ALL SELECT 100, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'NEVER', 'Things you should NEVER do', '["Light a campfire or burn waste in or near a forest in the dry season","Throw away lit cigarettes or matches","Try to fight a big fire yourself","Go near the fire for photos or selfies","Run uphill ahead of a fire","Go back into a burnt area before officials say it is safe"]', 12
UNION ALL SELECT 101, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'CHECKLIST', 'Forest Fires emergency checklist', '["Dry leaves are cleared around my home","I know my evacuation route","Masks are ready","Emergency kit is ready","Forest department contact and 112 are saved","Family plan is agreed","A water supply is near the house","I never leave campfires or burn waste"]', 13
UNION ALL SELECT 102, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'RELATED', 'Related disaster guides', '["heatwaves","droughts","building-fires"]', 14
UNION ALL SELECT 103, (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"112 India: National emergency response service","url":"https://112.gov.in/"}]', 15
UNION ALL SELECT 104, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'KEY_MESSAGE', 'Most important message', '"Get out, stay out, call 112. Use the stairs, never the lift."', 1
UNION ALL SELECT 105, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A building fire starts inside a home, school, shop or office. It can spread very fast, and smoke is the biggest danger.","why":"Fire needs heat, something that burns and air. Buildings hold many things that burn easily, such as furniture, curtains and plastic, and smoke quickly fills rooms.","causes":["Faulty wiring, overloaded sockets and electrical short circuits","Unattended cooking and LPG leaks","Candles, diyas, incense, heaters and cigarettes left near things that burn","Fireworks and crackers"],"effects":["Smoke can make people faint or struggle to breathe","Burns and other injuries","Loss of homes and belongings","Blocked exits"],"areas":["Fires can happen anywhere","Risk is higher in crowded buildings with old wiring or blocked exits","Schools, markets, hospitals, flats and factories all need clear exit plans"],"how":["A spark or flame touches something that burns","The fire grows, and heat and smoke spread","Smoke fills rooms and blocks the way out"]}', 2
UNION ALL SELECT 106, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Fire can start suddenly. Early signs give you time to get out.","signs":["The smell of smoke or burning plastic","Hot or sparking sockets and switches","A smoke alarm or fire alarm, or crackling sounds","Hot walls or doors","The smell of LPG"]}', 3
UNION ALL SELECT 107, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'BEFORE', 'Prevent fires', '["Do not overload sockets. Use good-quality wires and appliances, and have wiring checked by an electrician.","Never leave cooking, candles, diyas or heaters unattended.","Turn off the LPG regulator at night and when you go out.","Keep matches, lighters and crackers away from children."]', 4
UNION ALL SELECT 108, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'BEFORE', 'Be ready', '["Know two ways out of every room and building.","Keep exits, corridors and stairs clear.","Fit smoke alarms if you can.","Practise a fire drill at home and at school."]', 5
UNION ALL SELECT 109, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'BEFORE', 'Plan', '["Agree on a meeting point outside.","Save emergency contacts, including 112.","Learn how to use a fire extinguisher through proper training."]', 6
UNION ALL SELECT 110, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING', 'During the disaster', '[{"text":"Shout ''Fire!'' to warn others and leave at once. Do not stop for belongings.","key":true},{"text":"Use the stairs. Never use the lift.","key":true},{"text":"If there is smoke, stay low where the air is clearer, and cover your nose and mouth with a wet cloth if you can.","key":true},{"text":"Before opening a door, touch it with the back of your hand. If it is hot, do not open it."},{"text":"Close doors behind you to slow the fire."},{"text":"If you cannot get out, stay in a room with a window, block the gaps under the door with wet cloth, signal from the window and call 112."},{"text":"Once outside, stay out. Go to the meeting point, call 112 and tell the firefighters if anyone is still inside.","key":true},{"text":"If your clothes catch fire: Stop, Drop and Roll.","key":true},{"text":"Use a fire extinguisher only if the fire is small, you have been trained and you have a clear way out behind you. Otherwise, leave."}]', 7
UNION ALL SELECT 111, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'AFTER', 'Stay safe', '["Do not go back inside until firefighters say it is safe.","Keep away from damaged walls, floors and wires.","Get medical help for burns or breathing problems from smoke."]', 8
UNION ALL SELECT 112, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'AFTER', 'Recover', '["Do not switch the electricity back on until an electrician checks it.","Throw away food that was near the fire or smoke.","Ask your local authority about help for affected families."]', 9
UNION ALL SELECT 113, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'NEVER', 'Things you should NEVER do', '["Use the lift","Go back inside for belongings, pets or documents","Open a hot door","Hide under a bed or in a cupboard","Throw water on an oil or electrical fire","Try to fight a big or fast-growing fire"]', 10
UNION ALL SELECT 114, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'CHECKLIST', 'Building Fires emergency checklist', '["I know two exits from every room","Exits and stairs are kept clear","Meeting point outside is agreed","Emergency contacts, including 112, are saved","Sockets are not overloaded","LPG regulator is turned off at night","Smoke alarm is tested (if fitted)","We have practised a fire drill"]', 11
UNION ALL SELECT 115, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'RELATED', 'Related disaster guides', '["earthquakes","forest-fires","heatwaves"]', 12
UNION ALL SELECT 116, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'EXTRA', 'Illustrated guide', '{"guide":"sdr"}', 13
UNION ALL SELECT 117, (SELECT id FROM disasters WHERE slug = 'building-fires'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"112 India: National emergency response service","url":"https://112.gov.in/"}]', 14
UNION ALL SELECT 118, (SELECT id FROM disasters WHERE slug = 'droughts'), 'KEY_MESSAGE', 'Most important message', '"Every drop counts. Save water, store it safely and keep it clean."', 1
UNION ALL SELECT 119, (SELECT id FROM disasters WHERE slug = 'droughts'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A drought is a long time with much less rain than normal. It causes a shortage of water for drinking, farming and animals.","why":"When monsoon rains are weak or late, rivers, ponds, wells and groundwater slowly dry up.","causes":["Weak, late or failed monsoon rains","High heat that dries soil and water","Using too much groundwater","Cutting forests and losing wetlands that hold water"],"effects":["Drinking water becomes scarce","Crops fail, and food and animal fodder get expensive","Animals suffer","Farmers lose income and families may have to move away","Dirty water and poor hygiene can cause illness"],"areas":["Parts of Rajasthan and Gujarat","Marathwada and Vidarbha in Maharashtra","Interior Karnataka, Telangana and Rayalaseema in Andhra Pradesh","Bundelkhand in Uttar Pradesh and Madhya Pradesh","Many other areas in a poor monsoon year"],"how":["Rain stays much below normal for a long time","Ponds, rivers and groundwater levels fall","Crops fail and water becomes scarce"]}', 2
UNION ALL SELECT 120, (SELECT id FROM disasters WHERE slug = 'droughts'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Droughts build up slowly, so the signs show over weeks and months.","signs":["A late or weak monsoon, as reported by IMD","Falling water levels in wells, tanks and borewells","Dry ponds and rivers","Official announcements about water shortage from your state government","Crops wilting early"]}', 3
UNION ALL SELECT 121, (SELECT id FROM disasters WHERE slug = 'droughts'), 'BEFORE', 'Save water', '["Fix leaking taps and pipes.","Collect rainwater and help recharge groundwater where possible.","Farmers: ask local agriculture officers about water-saving methods, such as drip irrigation, and suitable crops."]', 4
UNION ALL SELECT 122, (SELECT id FROM disasters WHERE slug = 'droughts'), 'BEFORE', 'Store water safely', '["Store drinking water in clean, covered containers with a tap or a clean ladle.","Keep containers off the ground and clean them regularly.","Keep drinking water separate from water for other uses."]', 5
UNION ALL SELECT 123, (SELECT id FROM disasters WHERE slug = 'droughts'), 'BEFORE', 'Community', '["Help protect ponds, wells and tanks.","Plan fair sharing of water in your village or neighbourhood.","Plant native trees."]', 6
UNION ALL SELECT 124, (SELECT id FROM disasters WHERE slug = 'droughts'), 'DURING', 'During the disaster', '[{"text":"Use water carefully. Drinking and cooking come first.","key":true},{"text":"Reuse water where it is safe, such as water used to rinse vegetables, for plants."},{"text":"Keep washing your hands with soap. Use only the water you need.","key":true},{"text":"Drink only safe water. Boil or treat it if you are not sure. Do not use dirty pond water.","key":true},{"text":"Follow the authorities'' water rules and supply times."},{"text":"Store water in clean, covered containers and take it out with a clean ladle."},{"text":"Check on older people, children and neighbours who may need help."}]', 7
UNION ALL SELECT 125, (SELECT id FROM disasters WHERE slug = 'droughts'), 'AFTER', 'Keep saving', '["When rain returns, keep saving water. Reserves take time to refill.","Clean and check your stored water containers.","Repair wells, tanks and pipes."]', 8
UNION ALL SELECT 126, (SELECT id FROM disasters WHERE slug = 'droughts'), 'AFTER', 'Recover', '["Ask your local authority about relief and support available.","Look after health: wash hands, eat safe food and drink safe water.","Help neighbours get back on their feet."]', 9
UNION ALL SELECT 127, (SELECT id FROM disasters WHERE slug = 'droughts'), 'NEVER', 'Things you should NEVER do', '["Waste water by leaving taps running or over-washing vehicles and yards","Drink untreated water from dirty ponds or puddles","Store drinking water in open or dirty containers","Skip handwashing because water is short","Hoard water and take more than your fair share","Pollute ponds, rivers and wells"]', 10
UNION ALL SELECT 128, (SELECT id FROM disasters WHERE slug = 'droughts'), 'CHECKLIST', 'Droughts emergency checklist', '["No leaking taps or pipes","Clean, covered storage containers","Rainwater collection is planned","I know the local water supply schedule","I know how to make water safe to drink","Ideas for reusing water are ready","I have a plan to check on neighbours","Water-saving habits are taught to the family"]', 11
UNION ALL SELECT 129, (SELECT id FROM disasters WHERE slug = 'droughts'), 'RELATED', 'Related disaster guides', '["heatwaves","forest-fires","floods"]', 12
UNION ALL SELECT 130, (SELECT id FROM disasters WHERE slug = 'droughts'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 13
UNION ALL SELECT 131, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'KEY_MESSAGE', 'Most important message', '"Strong or long shaking near the coast, or the sea pulling back? Move to higher ground right away. Do not wait for a warning."', 1
UNION ALL SELECT 132, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'UNDERSTAND', 'Understanding the disaster', '{"what":"A tsunami is a series of giant sea waves. They are very different from normal waves. They carry huge power and can flood the coast far inland.","why":"Most tsunamis start when an undersea earthquake suddenly lifts or drops the sea floor and pushes a huge amount of water. Underwater landslides and volcanoes can also cause them.","causes":["Strong undersea earthquakes, the most common cause","Underwater landslides","Volcanic eruptions under the sea"],"effects":["Waves can flood the coast and rush far inland","Boats, houses and roads can be destroyed","Several waves can arrive, hours apart. The first may not be the biggest","Coastal land and water can stay polluted for a long time"],"areas":["India''s coastline, especially the east coast (Tamil Nadu, Andhra Pradesh and Odisha) and the Andaman and Nicobar Islands","The 2004 Indian Ocean tsunami badly hit these areas","Other coastal areas can be affected too","The Indian Tsunami Early Warning Centre at INCOIS in Hyderabad monitors the ocean and issues alerts"],"how":["An earthquake under the sea moves the sea floor","A huge amount of water is pushed up and spreads out as waves","The waves slow down and grow tall near the coast, then flood the land"]}', 2
UNION ALL SELECT 133, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'WARNING_SIGNS', 'Warning signs', '{"note":"Official warnings may come after an undersea earthquake, but near the coast there may not be time. Know the natural signs and act at once.","signs":["Strong or long earthquake shaking near the coast","The sea suddenly pulling back and showing the sea floor","A loud roar from the ocean","Official tsunami warnings, sirens or announcements"]}', 3
UNION ALL SELECT 134, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'BEFORE', 'Know your risk', '["Find out if your home, school or workplace is in a coastal danger zone.","Learn the nearest higher ground or tsunami evacuation route, and practise walking it."]', 4
UNION ALL SELECT 135, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'BEFORE', 'Plan and supplies', '["Agree on a family meeting point on high ground.","Keep your emergency kit in an easy-to-grab bag.","Save emergency contacts, including 112."]', 5
UNION ALL SELECT 136, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'BEFORE', 'Stay informed', '["Learn which official sources send tsunami alerts for your area.","Join community drills.","Fishing communities: learn the harbour alert procedures."]', 6
UNION ALL SELECT 137, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'DURING', 'During the disaster', '[{"text":"If the shaking is strong or long near the coast, or the sea pulls back, move inland or to higher ground at once. Do not wait for an official warning.","key":true},{"text":"Go on foot if you can. Roads may be jammed.","key":true},{"text":"Stay away from beaches, harbours, rivers and creeks that lead to the sea."},{"text":"Follow official warnings and evacuation orders."},{"text":"If you cannot reach high ground, go to the upper floor of a strong, tall building. Go as high as you can."},{"text":"Stay on high ground. Waves can keep coming for hours.","key":true},{"text":"Never go back to the sea to watch or take photos."}]', 7
UNION ALL SELECT 138, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'AFTER', 'Stay away from the coast', '["Stay away from the coast until the authorities declare it safe.","Do not trust a calm sea. More waves may come.","Avoid flooded areas, debris and damaged buildings."]', 8
UNION ALL SELECT 139, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'AFTER', 'Health and safety', '["Keep away from fallen wires and broken glass.","Use safe drinking water. Sea water and floodwater can pollute wells.","Get first aid for injuries."]', 9
UNION ALL SELECT 140, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'AFTER', 'Help safely', '["Help others only if it is safe.","Listen to the radio for instructions.","Report missing people to the authorities."]', 10
UNION ALL SELECT 141, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'NEVER', 'Things you should NEVER do', '["Go to the beach to watch the sea pull back","Wait for an official warning when you feel strong or long shaking near the coast","Go back for belongings before the all-clear","Think the first wave is the last","Drive on crowded coastal roads if you can walk to higher ground","Spread unverified messages"]', 11
UNION ALL SELECT 142, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'CHECKLIST', 'Tsunamis emergency checklist', '["I know if I live or work in a coastal danger zone","I know the evacuation route and high ground","I have practised the route","Emergency kit is in a grab-and-go bag","Family meeting point is agreed","Emergency contacts, including 112, are saved","I know the natural warning signs","I know my official alert sources"]', 12
UNION ALL SELECT 143, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'RELATED', 'Related disaster guides', '["earthquakes","cyclones","floods"]', 13
UNION ALL SELECT 144, (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'SOURCES', 'Read more from official sources', '[{"title":"NDMA: National Disaster Management Authority","url":"https://ndma.gov.in/"},{"title":"NIDM: National Institute of Disaster Management","url":"https://nidm.gov.in/"},{"title":"Sachet: Official disaster alerts","url":"https://sachet.ndma.gov.in/"},{"title":"IMD: India Meteorological Department weather information","url":"https://mausam.imd.gov.in/"}]', 14
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO safety_tips (id, title, description, disaster_id, stage)
SELECT * FROM (
SELECT 1 AS id, 'Prepare an emergency kit' AS title, 'Pack water, food, a first aid kit, a torch, a radio, medicines and documents.' AS description, NULL AS disaster_id, 'BEFORE' AS stage
UNION ALL SELECT 2, 'Identify safe places', 'Find the safest spots at home, school and work, and the nearest higher ground or shelter.', NULL, 'BEFORE'
UNION ALL SELECT 3, 'Save emergency contacts', 'Write down 112 and the numbers of family, neighbours and your doctor.', NULL, 'BEFORE'
UNION ALL SELECT 4, 'Know evacuation routes', 'Walk the route with your family so everyone can find it, even in the dark.', NULL, 'BEFORE'
UNION ALL SELECT 5, 'Prepare a family communication plan', 'Pick a meeting point and a relative outside your area everyone can contact.', NULL, 'BEFORE'
UNION ALL SELECT 6, 'Follow official weather alerts', 'Check IMD and Sachet, and listen to your local authority.', NULL, 'BEFORE'
UNION ALL SELECT 7, 'Stay calm', 'Take slow breaths. Calm people make better decisions.', NULL, 'DURING'
UNION ALL SELECT 8, 'Follow official instructions', 'Listen to the radio, alerts and your local authority.', NULL, 'DURING'
UNION ALL SELECT 9, 'Protect yourself first', 'You cannot help others if you are hurt.', NULL, 'DURING'
UNION ALL SELECT 10, 'Avoid dangerous areas', 'Stay away from floodwater, damaged buildings, slopes, windows and wires.', NULL, 'DURING'
UNION ALL SELECT 11, 'Help others only when it is safe', 'Call 112 for people who need rescue instead of taking risks.', NULL, 'DURING'
UNION ALL SELECT 12, 'Avoid damaged structures', 'Do not go into cracked or leaning buildings until they are checked.', NULL, 'AFTER'
UNION ALL SELECT 13, 'Stay away from fallen electrical wires', 'Assume every wire is live. Tell the authorities.', NULL, 'AFTER'
UNION ALL SELECT 14, 'Use safe drinking water', 'Use bottled, boiled or treated water.', NULL, 'AFTER'
UNION ALL SELECT 15, 'Follow official instructions', 'Return home only when you are told it is safe.', NULL, 'AFTER'
UNION ALL SELECT 16, 'Seek medical help when needed', 'Get help for injuries, fever, vomiting, loose motions and breathing problems.', NULL, 'AFTER'
UNION ALL SELECT 17, 'Safety tip', 'Save 112, India''s emergency number, in your phone, and teach children how to use it.', NULL, 'BEFORE'
UNION ALL SELECT 18, 'Safety tip', 'Keep a torch and spare batteries where you can find them in the dark.', NULL, 'BEFORE'
UNION ALL SELECT 19, 'Safety tip', 'Agree on a family meeting point outside your home, in case you get separated.', NULL, 'BEFORE'
UNION ALL SELECT 20, 'Safety tip', 'If the ground shakes, Drop, Cover and Hold On. Do not run outside while it is shaking.', NULL, 'DURING'
UNION ALL SELECT 21, 'Safety tip', 'Never walk or drive through floodwater. It can be deeper and faster than it looks.', NULL, 'DURING'
UNION ALL SELECT 22, 'Safety tip', 'When thunder roars, go indoors. Wait at least 30 minutes after the last thunder before going out.', NULL, 'DURING'
UNION ALL SELECT 23, 'Safety tip', 'In hot weather, drink water regularly, even if you do not feel thirsty.', NULL, 'DURING'
UNION ALL SELECT 24, 'Safety tip', 'In a fire, use the stairs, never the lift.', NULL, 'DURING'
UNION ALL SELECT 25, 'Safety tip', 'Keep important documents in a waterproof cover inside your emergency kit.', NULL, 'BEFORE'
UNION ALL SELECT 26, 'Safety tip', 'Before heavy rain or a cyclone, check alerts from IMD and the official Sachet app or website.', NULL, 'BEFORE'
UNION ALL SELECT 27, 'Safety tip', 'Check your emergency kit every six months. Replace old food, medicines and batteries.', NULL, 'BEFORE'
UNION ALL SELECT 28, 'Safety tip', 'Stay far away from fallen electric wires. Tell the authorities instead of touching them.', NULL, 'AFTER'
UNION ALL SELECT 29, 'Safety tip', 'After an earthquake, expect aftershocks. Drop, Cover and Hold On again each time.', NULL, 'AFTER'
UNION ALL SELECT 30, 'Safety tip', 'Near the coast, if shaking is strong or long, move to higher ground straight away. Do not wait for an alert.', NULL, 'DURING'
UNION ALL SELECT 31, 'Safety tip', 'After a flood, drink only safe water. Boil it or treat it before use if you are not sure.', NULL, 'AFTER'
UNION ALL SELECT 32, 'Floods: before', 'Find out if your home or school is in a flood-prone area.', (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE'
UNION ALL SELECT 33, 'Floods: before', 'Find the nearest higher ground and the safest way to reach it.', (SELECT id FROM disasters WHERE slug = 'floods'), 'BEFORE'
UNION ALL SELECT 34, 'Floods: during', 'Move to higher ground early when you are told to, or when water starts to rise. Do not wait.', (SELECT id FROM disasters WHERE slug = 'floods'), 'DURING'
UNION ALL SELECT 35, 'Floods: during', 'Never walk, swim or drive through floodwater. Fast water can knock you down, and vehicles can be swept away.', (SELECT id FROM disasters WHERE slug = 'floods'), 'DURING'
UNION ALL SELECT 36, 'Floods: after', 'Go home only when the authorities say it is safe.', (SELECT id FROM disasters WHERE slug = 'floods'), 'AFTER'
UNION ALL SELECT 37, 'Floods: after', 'Stay out of floodwater. It can hide sharp objects, open drains and dirt.', (SELECT id FROM disasters WHERE slug = 'floods'), 'AFTER'
UNION ALL SELECT 38, 'Earthquakes: before', 'Learn Drop, Cover and Hold On and practise it at home and school.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE'
UNION ALL SELECT 39, 'Earthquakes: before', 'Find the safest spots in each room, such as under a sturdy table away from windows.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'BEFORE'
UNION ALL SELECT 40, 'Earthquakes: during', 'DROP down onto your hands and knees.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'DURING'
UNION ALL SELECT 41, 'Earthquakes: during', 'COVER your head and neck under a sturdy table or desk. If there is none, cover your head with your arms next to an inside wall, away from windows.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'DURING'
UNION ALL SELECT 42, 'Earthquakes: during', 'HOLD ON to the table leg and move with it until the shaking stops.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'DURING'
UNION ALL SELECT 43, 'Earthquakes: after', 'Expect aftershocks. Drop, Cover and Hold On each time.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'AFTER'
UNION ALL SELECT 44, 'Earthquakes: after', 'Check yourself and others for injuries. Give first aid if you know how, and call 112 for serious injuries.', (SELECT id FROM disasters WHERE slug = 'earthquakes'), 'AFTER'
UNION ALL SELECT 45, 'Cyclones: before', 'Find your nearest cyclone shelter and the route to it.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE'
UNION ALL SELECT 46, 'Cyclones: before', 'Practise your family plan.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'BEFORE'
UNION ALL SELECT 47, 'Cyclones: during', 'If the authorities tell you to evacuate, go to the cyclone shelter right away.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'DURING'
UNION ALL SELECT 48, 'Cyclones: during', 'Stay indoors in a strong building. Keep away from windows and glass doors.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'DURING'
UNION ALL SELECT 49, 'Cyclones: during', 'If the wind suddenly drops, do not go outside. It may be the calm centre of the storm, and strong winds will return.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'DURING'
UNION ALL SELECT 50, 'Cyclones: after', 'Stay inside until officials say the cyclone has passed and it is safe.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'AFTER'
UNION ALL SELECT 51, 'Cyclones: after', 'Return home only after official clearance.', (SELECT id FROM disasters WHERE slug = 'cyclones'), 'AFTER'
UNION ALL SELECT 52, 'Landslides: before', 'Find out if your home is on or near a steep slope or an old landslide path.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE'
UNION ALL SELECT 53, 'Landslides: before', 'Learn the safe route and a safe place away from slopes.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'BEFORE'
UNION ALL SELECT 54, 'Landslides: during', 'If you are told to leave, or you see warning signs, go at once to a safe place away from the slope.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'DURING'
UNION ALL SELECT 55, 'Landslides: during', 'Move out of the slide''s path, to the side or to higher, stable ground. Do not run down the valley ahead of it.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'DURING'
UNION ALL SELECT 56, 'Landslides: during', 'If you cannot escape, curl into a tight ball and protect your head.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'DURING'
UNION ALL SELECT 57, 'Landslides: after', 'Stay away from the slide area. More soil and rocks can fall.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'AFTER'
UNION ALL SELECT 58, 'Landslides: after', 'Do not go back home until officials say it is safe.', (SELECT id FROM disasters WHERE slug = 'landslides'), 'AFTER'
UNION ALL SELECT 59, 'Heatwaves: before', 'Check IMD forecasts in the hot months.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'BEFORE'
UNION ALL SELECT 60, 'Heatwaves: before', 'Plan outdoor work and travel for early morning or evening.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'BEFORE'
UNION ALL SELECT 61, 'Heatwaves: during', 'Drink water often, even if you are not thirsty.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'DURING'
UNION ALL SELECT 62, 'Heatwaves: during', 'Stay indoors in the hottest part of the day, roughly noon to 3 pm.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'DURING'
UNION ALL SELECT 63, 'Heatwaves: during', 'Never leave children or pets in a parked vehicle.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'DURING'
UNION ALL SELECT 64, 'Heatwaves: during', 'If someone may have heatstroke, call 112 at once and start cooling them while you wait.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'DURING'
UNION ALL SELECT 65, 'Heatwaves: after', 'Keep drinking fluids and resting for a day or two.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'AFTER'
UNION ALL SELECT 66, 'Heatwaves: after', 'Watch for symptoms coming back.', (SELECT id FROM disasters WHERE slug = 'heatwaves'), 'AFTER'
UNION ALL SELECT 67, 'Thunderstorms and Lightning: before', 'Check weather alerts before going out, especially in the monsoon and pre-monsoon.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'BEFORE'
UNION ALL SELECT 68, 'Thunderstorms and Lightning: before', 'Decide where you will shelter, such as a strong building or a hard-topped vehicle.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'BEFORE'
UNION ALL SELECT 69, 'Thunderstorms and Lightning: during', 'Go inside a strong building, or a hard-topped vehicle with the windows closed.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'DURING'
UNION ALL SELECT 70, 'Thunderstorms and Lightning: during', 'Outdoors: stay away from trees, poles, hilltops, open fields, metal fences and water.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'DURING'
UNION ALL SELECT 71, 'Thunderstorms and Lightning: during', 'Wait 30 minutes after the last thunder before going outside.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'DURING'
UNION ALL SELECT 72, 'Thunderstorms and Lightning: after', 'Call 112 at once.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'AFTER'
UNION ALL SELECT 73, 'Thunderstorms and Lightning: after', 'A person struck by lightning does not carry an electric charge. It is safe to help them.', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning'), 'AFTER'
UNION ALL SELECT 74, 'Forest Fires: before', 'Never leave a campfire. Put it out fully with water and check that it is cool.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE'
UNION ALL SELECT 75, 'Forest Fires: before', 'Do not throw away cigarettes or matches in dry areas.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'BEFORE'
UNION ALL SELECT 76, 'Forest Fires: during', 'Report the fire right away to the forest department or 112, and say where it is.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'DURING'
UNION ALL SELECT 77, 'Forest Fires: during', 'If you are told to evacuate, leave early. Do not wait.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'DURING'
UNION ALL SELECT 78, 'Forest Fires: during', 'Do not try to fight a large fire. Leave it to trained firefighters.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'DURING'
UNION ALL SELECT 79, 'Forest Fires: after', 'Return only when officials say it is safe.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'AFTER'
UNION ALL SELECT 80, 'Forest Fires: after', 'Watch for falling trees, hot ground and small fires that restart.', (SELECT id FROM disasters WHERE slug = 'forest-fires'), 'AFTER'
UNION ALL SELECT 81, 'Building Fires: before', 'Do not overload sockets. Use good-quality wires and appliances, and have wiring checked by an electrician.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'BEFORE'
UNION ALL SELECT 82, 'Building Fires: before', 'Never leave cooking, candles, diyas or heaters unattended.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'BEFORE'
UNION ALL SELECT 83, 'Building Fires: during', 'Shout ''Fire!'' to warn others and leave at once. Do not stop for belongings.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING'
UNION ALL SELECT 84, 'Building Fires: during', 'Use the stairs. Never use the lift.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING'
UNION ALL SELECT 85, 'Building Fires: during', 'If there is smoke, stay low where the air is clearer, and cover your nose and mouth with a wet cloth if you can.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING'
UNION ALL SELECT 86, 'Building Fires: during', 'Once outside, stay out. Go to the meeting point, call 112 and tell the firefighters if anyone is still inside.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING'
UNION ALL SELECT 87, 'Building Fires: during', 'If your clothes catch fire: Stop, Drop and Roll.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'DURING'
UNION ALL SELECT 88, 'Building Fires: after', 'Do not go back inside until firefighters say it is safe.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'AFTER'
UNION ALL SELECT 89, 'Building Fires: after', 'Keep away from damaged walls, floors and wires.', (SELECT id FROM disasters WHERE slug = 'building-fires'), 'AFTER'
UNION ALL SELECT 90, 'Droughts: before', 'Fix leaking taps and pipes.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'BEFORE'
UNION ALL SELECT 91, 'Droughts: before', 'Collect rainwater and help recharge groundwater where possible.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'BEFORE'
UNION ALL SELECT 92, 'Droughts: during', 'Use water carefully. Drinking and cooking come first.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'DURING'
UNION ALL SELECT 93, 'Droughts: during', 'Keep washing your hands with soap. Use only the water you need.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'DURING'
UNION ALL SELECT 94, 'Droughts: during', 'Drink only safe water. Boil or treat it if you are not sure. Do not use dirty pond water.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'DURING'
UNION ALL SELECT 95, 'Droughts: after', 'When rain returns, keep saving water. Reserves take time to refill.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'AFTER'
UNION ALL SELECT 96, 'Droughts: after', 'Clean and check your stored water containers.', (SELECT id FROM disasters WHERE slug = 'droughts'), 'AFTER'
UNION ALL SELECT 97, 'Tsunamis: before', 'Find out if your home, school or workplace is in a coastal danger zone.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'BEFORE'
UNION ALL SELECT 98, 'Tsunamis: before', 'Learn the nearest higher ground or tsunami evacuation route, and practise walking it.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'BEFORE'
UNION ALL SELECT 99, 'Tsunamis: during', 'If the shaking is strong or long near the coast, or the sea pulls back, move inland or to higher ground at once. Do not wait for an official warning.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'DURING'
UNION ALL SELECT 100, 'Tsunamis: during', 'Go on foot if you can. Roads may be jammed.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'DURING'
UNION ALL SELECT 101, 'Tsunamis: during', 'Stay on high ground. Waves can keep coming for hours.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'DURING'
UNION ALL SELECT 102, 'Tsunamis: after', 'Stay away from the coast until the authorities declare it safe.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'AFTER'
UNION ALL SELECT 103, 'Tsunamis: after', 'Do not trust a calm sea. More waves may come.', (SELECT id FROM disasters WHERE slug = 'tsunamis'), 'AFTER'
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO quizzes (id, title, description, category, disaster_id)
SELECT * FROM (
SELECT 1 AS id, 'Floods quiz' AS title, 'Test what you know about floods.' AS description, 'FLOODS' AS category, (SELECT id FROM disasters WHERE slug = 'floods') AS disaster_id
UNION ALL SELECT 2, 'Earthquakes quiz', 'Test what you know about earthquakes.', 'EARTHQUAKES', (SELECT id FROM disasters WHERE slug = 'earthquakes')
UNION ALL SELECT 3, 'Cyclones quiz', 'Test what you know about cyclones.', 'CYCLONES', (SELECT id FROM disasters WHERE slug = 'cyclones')
UNION ALL SELECT 4, 'Landslides quiz', 'Test what you know about landslides.', 'OTHER', (SELECT id FROM disasters WHERE slug = 'landslides')
UNION ALL SELECT 5, 'Heatwaves quiz', 'Test what you know about heatwaves.', 'HEATWAVES', (SELECT id FROM disasters WHERE slug = 'heatwaves')
UNION ALL SELECT 6, 'Thunderstorms and Lightning quiz', 'Test what you know about thunderstorms and lightning.', 'OTHER', (SELECT id FROM disasters WHERE slug = 'thunderstorms-lightning')
UNION ALL SELECT 7, 'Forest Fires quiz', 'Test what you know about forest fires.', 'FIRE_SAFETY', (SELECT id FROM disasters WHERE slug = 'forest-fires')
UNION ALL SELECT 8, 'Building Fires quiz', 'Test what you know about building fires.', 'FIRE_SAFETY', (SELECT id FROM disasters WHERE slug = 'building-fires')
UNION ALL SELECT 9, 'Droughts quiz', 'Test what you know about droughts.', 'OTHER', (SELECT id FROM disasters WHERE slug = 'droughts')
UNION ALL SELECT 10, 'Tsunamis quiz', 'Test what you know about tsunamis.', 'OTHER', (SELECT id FROM disasters WHERE slug = 'tsunamis')
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO questions (id, quiz_id, question_text, explanation)
SELECT * FROM (
SELECT 1 AS id, 1 AS quiz_id, 'You see floodwater covering a road. What should you do?' AS question_text, 'Floodwater can be deeper and faster than it looks, and can hide holes. Never walk or drive through it.' AS explanation
UNION ALL SELECT 2, 1, 'Which water is safe to drink after a flood?', 'Floodwater mixes with dirt and waste. Use only bottled, boiled or treated water.'
UNION ALL SELECT 3, 1, 'You are in water and see sparks near a switch. What is safest?', 'Water and electricity are a deadly mix. Get out of the water, stay away, and ask for expert help.'
UNION ALL SELECT 4, 1, 'When should you move to higher ground?', 'Moving early keeps you safe. Floods can rise very fast.'
UNION ALL SELECT 5, 1, 'What should you do with food that touched floodwater?', 'Floodwater can carry germs that washing or cooking may not remove.'
UNION ALL SELECT 6, 2, 'What should you do when an earthquake starts and you are indoors?', 'Drop, Cover and Hold On protects your head and body from falling objects.'
UNION ALL SELECT 7, 2, 'Why should you avoid lifts during an earthquake?', 'Power can fail and lifts can get stuck. Use stairs after the shaking stops.'
UNION ALL SELECT 8, 2, 'Can scientists predict exactly when an earthquake will happen?', 'Earthquakes cannot be predicted, which is why preparing in advance matters.'
UNION ALL SELECT 9, 2, 'You are outdoors when the ground shakes. Where should you go?', 'Things can fall from buildings, trees and poles. Open ground is safest.'
UNION ALL SELECT 10, 2, 'After the main shaking stops, what should you expect?', 'Aftershocks are common. Drop, Cover and Hold On each time.'
UNION ALL SELECT 11, 2, 'You smell gas after an earthquake. What should you do?', 'A spark can set off leaking gas. Get out and keep flames and switches away.'
UNION ALL SELECT 12, 3, 'Which sources should you trust for cyclone warnings?', 'Use official sources such as IMD and your district authority.'
UNION ALL SELECT 13, 3, 'The wind suddenly stops during a cyclone. What should you do?', 'The calm may be the eye of the cyclone. Strong winds come back from the other side.'
UNION ALL SELECT 14, 3, 'Where is the safest place at home in strong winds?', 'Windows can break and things fly through the air. Keep away from glass.'
UNION ALL SELECT 15, 3, 'When can you return home after a cyclone?', 'Wait for official clearance. Hidden dangers remain, like wires and weak buildings.'
UNION ALL SELECT 16, 3, 'What is a storm surge?', 'A storm surge can flood coastal areas far from the shore. It is different from a tsunami.'
UNION ALL SELECT 17, 4, 'Which of these is a landslide warning sign?', 'New cracks, leaning trees and muddy streams can be signs of ground that is starting to move.'
UNION ALL SELECT 18, 4, 'Which weather often sets off landslides?', 'Rain soaks into slopes and makes soil heavy and slippery.'
UNION ALL SELECT 19, 4, 'If a landslide is coming, where should you move?', 'Get out of the path of the slide, to the side or to higher ground.'
UNION ALL SELECT 20, 4, 'Why should you stay away from the area after a landslide?', 'A slope that has slid once can slide again.'
UNION ALL SELECT 21, 4, 'What can reduce landslide risk near your home?', 'Clear drains carry water away. Cutting slopes or removing plants makes them weaker.'
UNION ALL SELECT 22, 5, 'Which is a sign of heatstroke that needs urgent help?', 'Heatstroke is an emergency. Call 112 and start cooling the person.'
UNION ALL SELECT 23, 5, 'What should you do first if someone may have heatstroke?', 'Heatstroke can be life-threatening. Get urgent medical help and cool the person while you wait.'
UNION ALL SELECT 24, 5, 'When should you avoid going out during a heatwave?', 'The sun and heat are strongest in the middle of the day.'
UNION ALL SELECT 25, 5, 'Is it safe to leave a child in a parked car for a few minutes?', 'A parked car heats up very fast. Children and pets must never be left inside.'
UNION ALL SELECT 26, 5, 'Which drinks help most in the heat?', 'Water and ORS replace what the body loses. Alcohol and fizzy drinks can make dehydration worse.'
UNION ALL SELECT 27, 5, 'How often should you drink water in a heatwave?', 'By the time you feel thirsty, your body may already be short of water.'
UNION ALL SELECT 28, 6, 'Where is a safe place during a thunderstorm?', 'A strong building or hard-topped vehicle gives the best protection.'
UNION ALL SELECT 29, 6, 'How long should you wait after the last thunder before going outside?', 'Lightning can still strike after the storm seems to be moving away.'
UNION ALL SELECT 30, 6, 'Is it safe to help a person who has been struck by lightning?', 'Call 112 and help right away. Quick first aid can save a life.'
UNION ALL SELECT 31, 6, 'Which activity is unsafe during a thunderstorm?', 'Lightning can travel through plumbing and wires. Stay away from taps and plugged-in appliances.'
UNION ALL SELECT 32, 6, 'You are stuck in an open field in a storm. Which position lowers your risk?', 'Staying low and small lowers the risk. It is a last resort. Always try to reach a shelter.'
UNION ALL SELECT 33, 7, 'Who starts most forest fires?', 'Most forest fires start from human carelessness, such as campfires, cigarettes and burning waste.'
UNION ALL SELECT 34, 7, 'What should you do if you see a forest fire?', 'Quick reports help firefighters stop a fire while it is still small.'
UNION ALL SELECT 35, 7, 'How can you reduce the smoke you breathe?', 'A damp cloth or mask helps filter smoke. Move away from it too.'
UNION ALL SELECT 36, 7, 'In which direction does fire usually spread fastest?', 'Heat rises, so flames preheat and ignite things uphill. Do not flee uphill.'
UNION ALL SELECT 37, 7, 'How should you put out a campfire?', 'A fire that looks out can still have hot embers that restart it.'
UNION ALL SELECT 38, 8, 'Should you use the lift in a fire?', 'Lifts can stop, fill with smoke and trap you. Always use the stairs.'
UNION ALL SELECT 39, 8, 'What is the first thing to do when you see a big fire?', 'Your life matters more than belongings. Get out, stay out and call for help.'
UNION ALL SELECT 40, 8, 'A room fills with smoke. How should you move?', 'Cleaner air is closer to the floor. Cover your nose and mouth with a wet cloth if you can.'
UNION ALL SELECT 41, 8, 'Your clothes catch fire. What should you do?', 'Running feeds the fire. Stop, drop to the ground and roll to put it out.'
UNION ALL SELECT 42, 8, 'Can you throw water on an oil or electrical fire?', 'Water can spread an oil fire and can carry electricity. Leave and call 112.'
UNION ALL SELECT 43, 8, 'Before opening a closed door in a fire, you should...', 'A hot door means fire is on the other side. Use another way out.'
UNION ALL SELECT 44, 9, 'A drought is...', 'A drought is a long dry spell that causes water shortages.'
UNION ALL SELECT 45, 9, 'During a water shortage, what should get water first?', 'Drinking and cooking are essential. Everything else can wait.'
UNION ALL SELECT 46, 9, 'What is a safe way to store drinking water?', 'Covered, clean containers keep dirt and germs out.'
UNION ALL SELECT 47, 9, 'Should you stop washing hands when water is scarce?', 'Handwashing with soap prevents illness, which is even more important when water is dirty or short.'
UNION ALL SELECT 48, 9, 'Which action helps save water?', 'Collecting rainwater gives you extra water and helps refill groundwater.'
UNION ALL SELECT 49, 10, 'You feel strong or long earthquake shaking near the coast. What should you do?', 'Strong or long shaking near the coast is a natural warning. Move at once. Do not wait for an official message.'
UNION ALL SELECT 50, 10, 'The sea suddenly pulls far back from the shore. This may mean...', 'A sudden, unusual drop in sea level can be a sign. Move to higher ground.'
UNION ALL SELECT 51, 10, 'Is the first tsunami wave always the biggest?', 'A tsunami is a series of waves that can arrive hours apart.'
UNION ALL SELECT 52, 10, 'When is it safe to return to the coast?', 'A calm sea can still be followed by more waves. Wait for the official all-clear.'
UNION ALL SELECT 53, 10, 'What is the best way to leave a tsunami danger zone?', 'Roads can be jammed. Moving on foot to higher ground is often fastest.'
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO quiz_options (id, question_id, option_text, is_correct)
SELECT * FROM (
SELECT 1 AS id, 1 AS question_id, 'Drive through it slowly' AS option_text, FALSE AS is_correct
UNION ALL SELECT 2, 1, 'Walk across if it looks shallow', FALSE
UNION ALL SELECT 3, 1, 'Turn around and find another way', TRUE
UNION ALL SELECT 4, 1, 'Follow the car in front', FALSE
UNION ALL SELECT 5, 2, 'Water standing in the street', FALSE
UNION ALL SELECT 6, 2, 'Tap water without checking it', FALSE
UNION ALL SELECT 7, 2, 'Rainwater from the ground', FALSE
UNION ALL SELECT 8, 2, 'Bottled, boiled or treated water', TRUE
UNION ALL SELECT 9, 3, 'Touch the switch to turn it off', FALSE
UNION ALL SELECT 10, 3, 'Leave the water, stay away and get an electrician or the authorities', TRUE
UNION ALL SELECT 11, 3, 'Splash water on the sparks', FALSE
UNION ALL SELECT 12, 3, 'Plug in a fan', FALSE
UNION ALL SELECT 13, 4, 'Only when water enters the house', FALSE
UNION ALL SELECT 14, 4, 'As soon as you are told to, or when water starts to rise', TRUE
UNION ALL SELECT 15, 4, 'After taking photographs', FALSE
UNION ALL SELECT 16, 4, 'When water reaches the roof', FALSE
UNION ALL SELECT 17, 5, 'Wash it and eat it', FALSE
UNION ALL SELECT 18, 5, 'Cook it well and eat it', FALSE
UNION ALL SELECT 19, 5, 'Throw it away', TRUE
UNION ALL SELECT 20, 5, 'Dry it in the sun', FALSE
UNION ALL SELECT 21, 6, 'Run outside', FALSE
UNION ALL SELECT 22, 6, 'Use the lift', FALSE
UNION ALL SELECT 23, 6, 'Drop, Cover and Hold On under a sturdy table', TRUE
UNION ALL SELECT 24, 6, 'Stand next to a window', FALSE
UNION ALL SELECT 25, 7, 'They may stop working and trap you', TRUE
UNION ALL SELECT 26, 7, 'They are too slow', FALSE
UNION ALL SELECT 27, 7, 'They are too expensive', FALSE
UNION ALL SELECT 28, 7, 'There is no reason', FALSE
UNION ALL SELECT 29, 8, 'Yes, days ahead', FALSE
UNION ALL SELECT 30, 8, 'Yes, by watching animals', FALSE
UNION ALL SELECT 31, 8, 'No, so we must always be prepared', TRUE
UNION ALL SELECT 32, 8, 'Only in India', FALSE
UNION ALL SELECT 33, 9, 'Next to a tall building', FALSE
UNION ALL SELECT 34, 9, 'Under a tree', FALSE
UNION ALL SELECT 35, 9, 'Under an electric pole', FALSE
UNION ALL SELECT 36, 9, 'An open area away from buildings, trees and wires', TRUE
UNION ALL SELECT 37, 10, 'No more shaking', FALSE
UNION ALL SELECT 38, 10, 'Aftershocks', TRUE
UNION ALL SELECT 39, 10, 'A cyclone', FALSE
UNION ALL SELECT 40, 10, 'Nothing at all', FALSE
UNION ALL SELECT 41, 11, 'Light a candle to see', FALSE
UNION ALL SELECT 42, 11, 'Open windows, leave, and avoid switches and flames', TRUE
UNION ALL SELECT 43, 11, 'Turn on the fan', FALSE
UNION ALL SELECT 44, 11, 'Carry on cooking', FALSE
UNION ALL SELECT 45, 12, 'Forwarded messages', FALSE
UNION ALL SELECT 46, 12, 'IMD and local authorities', TRUE
UNION ALL SELECT 47, 12, 'Rumours', FALSE
UNION ALL SELECT 48, 12, 'Anyone on social media', FALSE
UNION ALL SELECT 49, 13, 'Go outside to check', FALSE
UNION ALL SELECT 50, 13, 'Stay inside. The storm may return', TRUE
UNION ALL SELECT 51, 13, 'Go to the beach', FALSE
UNION ALL SELECT 52, 13, 'Drive home', FALSE
UNION ALL SELECT 53, 14, 'Next to a large window', FALSE
UNION ALL SELECT 54, 14, 'On the roof', FALSE
UNION ALL SELECT 55, 14, 'A small inner room away from windows', TRUE
UNION ALL SELECT 56, 14, 'Under a tree', FALSE
UNION ALL SELECT 57, 15, 'As soon as rain slows', FALSE
UNION ALL SELECT 58, 15, 'When officials say it is safe', TRUE
UNION ALL SELECT 59, 15, 'When you feel like it', FALSE
UNION ALL SELECT 60, 15, 'At night', FALSE
UNION ALL SELECT 61, 16, 'Sea water pushed onto land by cyclone winds', TRUE
UNION ALL SELECT 62, 16, 'A kind of rain', FALSE
UNION ALL SELECT 63, 16, 'A wave caused by an earthquake', FALSE
UNION ALL SELECT 64, 16, 'A strong wind on land', FALSE
UNION ALL SELECT 65, 17, 'New cracks in the ground', TRUE
UNION ALL SELECT 66, 17, 'A clear blue sky', FALSE
UNION ALL SELECT 67, 17, 'A cool breeze', FALSE
UNION ALL SELECT 68, 17, 'Birds singing', FALSE
UNION ALL SELECT 69, 18, 'Heavy or long rain', TRUE
UNION ALL SELECT 70, 18, 'Light fog', FALSE
UNION ALL SELECT 71, 18, 'Bright sunshine', FALSE
UNION ALL SELECT 72, 18, 'A cold wind', FALSE
UNION ALL SELECT 73, 19, 'Down the valley', FALSE
UNION ALL SELECT 74, 19, 'Toward the slope', FALSE
UNION ALL SELECT 75, 19, 'Out of its path, to higher stable ground', TRUE
UNION ALL SELECT 76, 19, 'Into a river', FALSE
UNION ALL SELECT 77, 20, 'More soil and rocks can fall', TRUE
UNION ALL SELECT 78, 20, 'Photographs are banned', FALSE
UNION ALL SELECT 79, 20, 'It is boring', FALSE
UNION ALL SELECT 80, 20, 'It will be cleaned right away', FALSE
UNION ALL SELECT 81, 21, 'Cutting soil from the slope', FALSE
UNION ALL SELECT 82, 21, 'Blocking streams', FALSE
UNION ALL SELECT 83, 21, 'Keeping drains clear', TRUE
UNION ALL SELECT 84, 21, 'Removing all plants', FALSE
UNION ALL SELECT 85, 22, 'Confusion, fainting and very hot skin', TRUE
UNION ALL SELECT 86, 22, 'A little thirst', FALSE
UNION ALL SELECT 87, 22, 'Sneezing', FALSE
UNION ALL SELECT 88, 22, 'Itchy eyes', FALSE
UNION ALL SELECT 89, 23, 'Give them tea', FALSE
UNION ALL SELECT 90, 23, 'Let them sleep', FALSE
UNION ALL SELECT 91, 23, 'Call 112 and begin cooling them', TRUE
UNION ALL SELECT 92, 23, 'Send them for a run', FALSE
UNION ALL SELECT 93, 24, 'Early morning', FALSE
UNION ALL SELECT 94, 24, 'Around noon to 3 pm', TRUE
UNION ALL SELECT 95, 24, 'Late evening', FALSE
UNION ALL SELECT 96, 24, 'At night', FALSE
UNION ALL SELECT 97, 25, 'Yes, with the windows open slightly', FALSE
UNION ALL SELECT 98, 25, 'Yes, in the shade', FALSE
UNION ALL SELECT 99, 25, 'No, never', TRUE
UNION ALL SELECT 100, 25, 'Only for five minutes', FALSE
UNION ALL SELECT 101, 26, 'Fizzy drinks', FALSE
UNION ALL SELECT 102, 26, 'Water, ORS or buttermilk', TRUE
UNION ALL SELECT 103, 26, 'Alcohol', FALSE
UNION ALL SELECT 104, 26, 'Very strong coffee', FALSE
UNION ALL SELECT 105, 27, 'Only when thirsty', FALSE
UNION ALL SELECT 106, 27, 'Often, even if not thirsty', TRUE
UNION ALL SELECT 107, 27, 'Only with meals', FALSE
UNION ALL SELECT 108, 27, 'Once a day', FALSE
UNION ALL SELECT 109, 28, 'Under a lone tree', FALSE
UNION ALL SELECT 110, 28, 'Inside a strong building', TRUE
UNION ALL SELECT 111, 28, 'In an open field', FALSE
UNION ALL SELECT 112, 28, 'In a pond', FALSE
UNION ALL SELECT 113, 29, '5 minutes', FALSE
UNION ALL SELECT 114, 29, '30 minutes', TRUE
UNION ALL SELECT 115, 29, '1 minute', FALSE
UNION ALL SELECT 116, 29, 'You do not need to wait', FALSE
UNION ALL SELECT 117, 30, 'Yes, they do not carry an electric charge', TRUE
UNION ALL SELECT 118, 30, 'No, never touch them', FALSE
UNION ALL SELECT 119, 30, 'Only with rubber gloves', FALSE
UNION ALL SELECT 120, 30, 'Only after an hour', FALSE
UNION ALL SELECT 121, 31, 'Taking a shower', TRUE
UNION ALL SELECT 122, 31, 'Reading away from windows', FALSE
UNION ALL SELECT 123, 31, 'Sitting in a hard-topped car', FALSE
UNION ALL SELECT 124, 31, 'Staying inside a house', FALSE
UNION ALL SELECT 125, 32, 'Lying flat on the ground', FALSE
UNION ALL SELECT 126, 32, 'Standing tall', FALSE
UNION ALL SELECT 127, 32, 'Crouching low with feet together', TRUE
UNION ALL SELECT 128, 32, 'Holding up an umbrella', FALSE
UNION ALL SELECT 129, 33, 'People, often by accident', TRUE
UNION ALL SELECT 130, 33, 'The moon', FALSE
UNION ALL SELECT 131, 33, 'The rain', FALSE
UNION ALL SELECT 132, 33, 'The sea', FALSE
UNION ALL SELECT 133, 34, 'Report it at once', TRUE
UNION ALL SELECT 134, 34, 'Take a selfie', FALSE
UNION ALL SELECT 135, 34, 'Walk closer to look', FALSE
UNION ALL SELECT 136, 34, 'Ignore it', FALSE
UNION ALL SELECT 137, 35, 'Cover your nose and mouth with a damp cloth or mask', TRUE
UNION ALL SELECT 138, 35, 'Breathe deeply', FALSE
UNION ALL SELECT 139, 35, 'Run as fast as you can', FALSE
UNION ALL SELECT 140, 35, 'Open all windows', FALSE
UNION ALL SELECT 141, 36, 'Uphill', TRUE
UNION ALL SELECT 142, 36, 'Downhill into water', FALSE
UNION ALL SELECT 143, 36, 'Against the wind', FALSE
UNION ALL SELECT 144, 36, 'It does not spread', FALSE
UNION ALL SELECT 145, 37, 'Pour water, stir and check it is cool', TRUE
UNION ALL SELECT 146, 37, 'Leave the embers', FALSE
UNION ALL SELECT 147, 37, 'Cover it with dry leaves', FALSE
UNION ALL SELECT 148, 37, 'Walk away', FALSE
UNION ALL SELECT 149, 38, 'Yes', FALSE
UNION ALL SELECT 150, 38, 'No, use the stairs', TRUE
UNION ALL SELECT 151, 38, 'Only if it is crowded', FALSE
UNION ALL SELECT 152, 38, 'Only to go up', FALSE
UNION ALL SELECT 153, 39, 'Try to fight it', FALSE
UNION ALL SELECT 154, 39, 'Get out and call 112', TRUE
UNION ALL SELECT 155, 39, 'Hide', FALSE
UNION ALL SELECT 156, 39, 'Collect valuables', FALSE
UNION ALL SELECT 157, 40, 'Stay low and cover your nose', TRUE
UNION ALL SELECT 158, 40, 'Stand up straight', FALSE
UNION ALL SELECT 159, 40, 'Run through the smoke', FALSE
UNION ALL SELECT 160, 40, 'Open every window', FALSE
UNION ALL SELECT 161, 41, 'Run', FALSE
UNION ALL SELECT 162, 41, 'Stop, Drop and Roll', TRUE
UNION ALL SELECT 163, 41, 'Wave your arms', FALSE
UNION ALL SELECT 164, 41, 'Take the lift', FALSE
UNION ALL SELECT 165, 42, 'Yes', FALSE
UNION ALL SELECT 166, 42, 'No, it can make it worse', TRUE
UNION ALL SELECT 167, 42, 'Only a little', FALSE
UNION ALL SELECT 168, 42, 'Only from far away', FALSE
UNION ALL SELECT 169, 43, 'Kick it open', FALSE
UNION ALL SELECT 170, 43, 'Touch it with the back of your hand', TRUE
UNION ALL SELECT 171, 43, 'Open it fully', FALSE
UNION ALL SELECT 172, 43, 'Lean on it', FALSE
UNION ALL SELECT 173, 44, 'Too much rain', FALSE
UNION ALL SELECT 174, 44, 'A long period with much less rain than normal', TRUE
UNION ALL SELECT 175, 44, 'A strong storm', FALSE
UNION ALL SELECT 176, 44, 'An earthquake', FALSE
UNION ALL SELECT 177, 45, 'Washing cars', FALSE
UNION ALL SELECT 178, 45, 'Drinking and cooking', TRUE
UNION ALL SELECT 179, 45, 'Watering lawns', FALSE
UNION ALL SELECT 180, 45, 'Filling pools', FALSE
UNION ALL SELECT 181, 46, 'A clean, covered container', TRUE
UNION ALL SELECT 182, 46, 'An open bucket', FALSE
UNION ALL SELECT 183, 46, 'An old paint tin', FALSE
UNION ALL SELECT 184, 46, 'An uncovered pot', FALSE
UNION ALL SELECT 185, 47, 'Yes', FALSE
UNION ALL SELECT 186, 47, 'No, wash with soap using only a little water', TRUE
UNION ALL SELECT 187, 47, 'Only on Sundays', FALSE
UNION ALL SELECT 188, 47, 'Use sand instead', FALSE
UNION ALL SELECT 189, 48, 'Rainwater harvesting', TRUE
UNION ALL SELECT 190, 48, 'Leaving taps on', FALSE
UNION ALL SELECT 191, 48, 'Wasting water', FALSE
UNION ALL SELECT 192, 48, 'Polluting wells', FALSE
UNION ALL SELECT 193, 49, 'Move to higher ground right away', TRUE
UNION ALL SELECT 194, 49, 'Wait for a warning', FALSE
UNION ALL SELECT 195, 49, 'Go swimming', FALSE
UNION ALL SELECT 196, 49, 'Go to the beach to look', FALSE
UNION ALL SELECT 197, 50, 'Just low tide, so ignore it', FALSE
UNION ALL SELECT 198, 50, 'A tsunami may be coming', TRUE
UNION ALL SELECT 199, 50, 'Good fishing', FALSE
UNION ALL SELECT 200, 50, 'Nothing', FALSE
UNION ALL SELECT 201, 51, 'Yes', FALSE
UNION ALL SELECT 202, 51, 'No, later waves can be bigger', TRUE
UNION ALL SELECT 203, 51, 'It is always the last', FALSE
UNION ALL SELECT 204, 51, 'It is always small', FALSE
UNION ALL SELECT 205, 52, 'When the sea looks calm', FALSE
UNION ALL SELECT 206, 52, 'When the authorities declare it safe', TRUE
UNION ALL SELECT 207, 52, 'After one hour', FALSE
UNION ALL SELECT 208, 52, 'At sunset', FALSE
UNION ALL SELECT 209, 53, 'Walk inland or uphill if you can', TRUE
UNION ALL SELECT 210, 53, 'Drive on busy coastal roads', FALSE
UNION ALL SELECT 211, 53, 'Swim out to sea', FALSE
UNION ALL SELECT 212, 53, 'Hide in a basement', FALSE
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO awareness_events (id, title, event_date, description, importance, suggested_activity, image_url, recurrence, month_of_year, day_of_month, weekday, week_of_month)
SELECT * FROM (
SELECT 1 AS id, 'International Day for Disaster Risk Reduction' AS title, '2026-10-13' AS event_date, 'A day to talk about reducing disaster risk in our homes, schools and neighbourhoods.' AS description, 'It reminds everyone that preparing ahead reduces harm when a disaster strikes.' AS importance, 'Hold a class or family discussion: what are the hazards near us, and what can we do about them?' AS suggested_activity, 'svg:before' AS image_url, 'ANNUAL_DATE' AS recurrence, 10 AS month_of_year, 13 AS day_of_month, NULL AS weekday, NULL AS week_of_month
UNION ALL SELECT 2, 'World Tsunami Awareness Day', '2026-11-05', 'Learn the natural warning signs of a tsunami and how to move to higher ground.', 'Tsunamis can come with little time to act, so knowing the natural signs saves lives.', 'Walk a safe route to higher ground with your family or class, and talk about the natural warning signs.', 'svg:tsunamis', 'ANNUAL_DATE', 11, 5, NULL, NULL
UNION ALL SELECT 3, 'World Environment Day', '2026-06-05', 'Healthy forests, rivers and coasts help protect us from many hazards.', 'Trees, wetlands and clean rivers help hold soil, soak up rain and cool the air.', 'Plant a native sapling, or clean up a drain or pond edge with your school or neighbours.', 'svg:landslides', 'ANNUAL_DATE', 6, 5, NULL, NULL
UNION ALL SELECT 4, 'World First Aid Day', '2026-09-12', 'Learn basic first aid. Quick, calm help can save a life.', 'Quick first aid in the first minutes can make a big difference before help arrives.', 'Join a first aid session run by a recognised organisation, and check that your first aid kit is complete.', 'svg:firstaid', 'ANNUAL_NTH_WEEKDAY', 9, NULL, 'SATURDAY', 2
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO emergency_resources (id, title, description, website_url, category)
SELECT * FROM (
SELECT 1 AS id, 'NDMA' AS title, 'National Disaster Management Authority' AS description, 'https://ndma.gov.in/' AS website_url, 'DISASTER_MANAGEMENT' AS category
UNION ALL SELECT 2, 'Sachet', 'Official disaster alerts', 'https://sachet.ndma.gov.in/', 'ALERTS'
UNION ALL SELECT 3, 'IMD', 'India Meteorological Department weather information', 'https://mausam.imd.gov.in/', 'WEATHER'
UNION ALL SELECT 4, 'NIDM', 'National Institute of Disaster Management', 'https://nidm.gov.in/', 'DISASTER_MANAGEMENT'
UNION ALL SELECT 5, '112 India', 'National emergency response service', 'https://112.gov.in/', 'EMERGENCY_SERVICE'
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v1');

INSERT IGNORE INTO seed_history (name) VALUES ('content-v1');

-- content-v2: category quizzes (General disaster awareness, Fire safety, Other disasters)

INSERT INTO quizzes (title, description, category, disaster_id)
SELECT * FROM (
SELECT 'General disaster awareness' AS title, 'The basics that help in every kind of emergency.' AS description, 'GENERAL' AS category, NULL AS disaster_id
UNION ALL SELECT 'Fire safety', 'Fires in buildings and forests: how to stay safe.', 'FIRE_SAFETY', NULL
UNION ALL SELECT 'Other disasters', 'Landslides, lightning, droughts and tsunamis.', 'OTHER', NULL
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v2');

INSERT INTO questions (quiz_id, question_text, explanation)
SELECT * FROM (
SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AS quiz_id, 'Where should you look for official warnings about heavy rain or a cyclone?' AS question_text, 'Official sources such as IMD, Sachet and your local authority give reliable warnings. Unchecked messages can be wrong.' AS explanation
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'Which three stages should you prepare for in any emergency?', 'Good preparation covers what to do before, during and after a disaster.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'Which of these belongs in an emergency kit?', 'A kit holds light, useful basics such as water, a torch, a first aid kit, a radio and your documents.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'Why should your family agree on a meeting point outside the home?', 'In an emergency, phones may not work. A known meeting point helps a family find each other.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'In any emergency, what comes first?', 'Your safety comes first. You cannot help others if you are hurt.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'How often should you check your emergency kit?', 'Food, medicines and batteries can run out or expire. Check and replace them regularly.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'You see a fallen electric wire after a storm. What should you do?', 'Assume every fallen wire is live. Never touch it or go near it.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1), 'During a real emergency, whose instructions should you follow?', 'Authorities have the best information about the danger and the safest actions.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'Should you use the lift in a fire?', 'Lifts can stop, fill with smoke and trap you. Always use the stairs.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'What is the first thing to do when you see a big fire?', 'Your life matters more than belongings. Get out, stay out and call for help.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'A room fills with smoke. How should you move?', 'Cleaner air is closer to the floor. Cover your nose and mouth with a wet cloth if you can.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'Your clothes catch fire. What should you do?', 'Running feeds the fire. Stop, drop to the ground and roll to put it out.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'Can you throw water on an oil or electrical fire?', 'Water can spread an oil fire and can carry electricity. Leave and call 112.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'Before opening a closed door in a fire, you should...', 'A hot door means fire is on the other side. Use another way out.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'Who starts most forest fires?', 'Most forest fires start from human carelessness, such as campfires, cigarettes and burning waste.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1), 'How can you reduce the smoke you breathe?', 'A damp cloth or mask helps filter smoke. Move away from it too.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'Which of these is a landslide warning sign?', 'New cracks, leaning trees and muddy streams can be signs of ground that is starting to move.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'If a landslide is coming, where should you move?', 'Get out of the path of the slide, to the side or to higher ground.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'Where is a safe place during a thunderstorm?', 'A strong building or hard-topped vehicle gives the best protection.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'How long should you wait after the last thunder before going outside?', 'Lightning can still strike after the storm seems to be moving away.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'During a water shortage, what should get water first?', 'Drinking and cooking are essential. Everything else can wait.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'Should you stop washing hands when water is scarce?', 'Handwashing with soap prevents illness, which is even more important when water is dirty or short.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'You feel strong or long earthquake shaking near the coast. What should you do?', 'Strong or long shaking near the coast is a natural warning. Move at once. Do not wait for an official message.'
UNION ALL SELECT (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1), 'Is the first tsunami wave always the biggest?', 'A tsunami is a series of waves that can arrive hours apart.'
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v2');

INSERT INTO quiz_options (question_id, option_text, is_correct)
SELECT * FROM (
SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Where should you look for official warnings about heavy rain or a cyclone?' ORDER BY id DESC LIMIT 1) AS question_id, 'IMD, Sachet and your local authority' AS option_text, TRUE AS is_correct
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Where should you look for official warnings about heavy rain or a cyclone?' ORDER BY id DESC LIMIT 1), 'A forwarded message from a stranger', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Where should you look for official warnings about heavy rain or a cyclone?' ORDER BY id DESC LIMIT 1), 'Rumours at the market', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Where should you look for official warnings about heavy rain or a cyclone?' ORDER BY id DESC LIMIT 1), 'A post nobody can check', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which three stages should you prepare for in any emergency?' ORDER BY id DESC LIMIT 1), 'Before, during and after', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which three stages should you prepare for in any emergency?' ORDER BY id DESC LIMIT 1), 'Morning, noon and night', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which three stages should you prepare for in any emergency?' ORDER BY id DESC LIMIT 1), 'Win, lose and draw', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which three stages should you prepare for in any emergency?' ORDER BY id DESC LIMIT 1), 'Start, middle and finish', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these belongs in an emergency kit?' ORDER BY id DESC LIMIT 1), 'Drinking water, a torch and a first aid kit', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these belongs in an emergency kit?' ORDER BY id DESC LIMIT 1), 'A heavy television', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these belongs in an emergency kit?' ORDER BY id DESC LIMIT 1), 'Fireworks', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these belongs in an emergency kit?' ORDER BY id DESC LIMIT 1), 'A large mirror', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Why should your family agree on a meeting point outside the home?' ORDER BY id DESC LIMIT 1), 'So everyone knows where to meet if you get separated', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Why should your family agree on a meeting point outside the home?' ORDER BY id DESC LIMIT 1), 'To play games there', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Why should your family agree on a meeting point outside the home?' ORDER BY id DESC LIMIT 1), 'To save money', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'Why should your family agree on a meeting point outside the home?' ORDER BY id DESC LIMIT 1), 'It is not useful', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'In any emergency, what comes first?' ORDER BY id DESC LIMIT 1), 'Protect yourself and move away from danger', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'In any emergency, what comes first?' ORDER BY id DESC LIMIT 1), 'Take photos for social media', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'In any emergency, what comes first?' ORDER BY id DESC LIMIT 1), 'Go closer to look at the danger', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'In any emergency, what comes first?' ORDER BY id DESC LIMIT 1), 'Collect all your belongings', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'How often should you check your emergency kit?' ORDER BY id DESC LIMIT 1), 'About every six months', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'How often should you check your emergency kit?' ORDER BY id DESC LIMIT 1), 'Never', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'How often should you check your emergency kit?' ORDER BY id DESC LIMIT 1), 'Only after a disaster', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'How often should you check your emergency kit?' ORDER BY id DESC LIMIT 1), 'Once in ten years', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'You see a fallen electric wire after a storm. What should you do?' ORDER BY id DESC LIMIT 1), 'Stay far away and tell the authorities', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'You see a fallen electric wire after a storm. What should you do?' ORDER BY id DESC LIMIT 1), 'Touch it with a stick', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'You see a fallen electric wire after a storm. What should you do?' ORDER BY id DESC LIMIT 1), 'Step over it carefully', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'You see a fallen electric wire after a storm. What should you do?' ORDER BY id DESC LIMIT 1), 'Move it out of the way', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'During a real emergency, whose instructions should you follow?' ORDER BY id DESC LIMIT 1), 'Your local authorities and official instructions', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'During a real emergency, whose instructions should you follow?' ORDER BY id DESC LIMIT 1), 'Whoever shouts the loudest', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'During a real emergency, whose instructions should you follow?' ORDER BY id DESC LIMIT 1), 'Nobody', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'General disaster awareness' ORDER BY id DESC LIMIT 1) AND question_text = 'During a real emergency, whose instructions should you follow?' ORDER BY id DESC LIMIT 1), 'Only your own guess', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you use the lift in a fire?' ORDER BY id DESC LIMIT 1), 'Yes', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you use the lift in a fire?' ORDER BY id DESC LIMIT 1), 'No, use the stairs', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you use the lift in a fire?' ORDER BY id DESC LIMIT 1), 'Only if it is crowded', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you use the lift in a fire?' ORDER BY id DESC LIMIT 1), 'Only to go up', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'What is the first thing to do when you see a big fire?' ORDER BY id DESC LIMIT 1), 'Try to fight it', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'What is the first thing to do when you see a big fire?' ORDER BY id DESC LIMIT 1), 'Get out and call 112', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'What is the first thing to do when you see a big fire?' ORDER BY id DESC LIMIT 1), 'Hide', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'What is the first thing to do when you see a big fire?' ORDER BY id DESC LIMIT 1), 'Collect valuables', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'A room fills with smoke. How should you move?' ORDER BY id DESC LIMIT 1), 'Stay low and cover your nose', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'A room fills with smoke. How should you move?' ORDER BY id DESC LIMIT 1), 'Stand up straight', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'A room fills with smoke. How should you move?' ORDER BY id DESC LIMIT 1), 'Run through the smoke', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'A room fills with smoke. How should you move?' ORDER BY id DESC LIMIT 1), 'Open every window', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Your clothes catch fire. What should you do?' ORDER BY id DESC LIMIT 1), 'Run', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Your clothes catch fire. What should you do?' ORDER BY id DESC LIMIT 1), 'Stop, Drop and Roll', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Your clothes catch fire. What should you do?' ORDER BY id DESC LIMIT 1), 'Wave your arms', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Your clothes catch fire. What should you do?' ORDER BY id DESC LIMIT 1), 'Take the lift', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Can you throw water on an oil or electrical fire?' ORDER BY id DESC LIMIT 1), 'Yes', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Can you throw water on an oil or electrical fire?' ORDER BY id DESC LIMIT 1), 'No, it can make it worse', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Can you throw water on an oil or electrical fire?' ORDER BY id DESC LIMIT 1), 'Only a little', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Can you throw water on an oil or electrical fire?' ORDER BY id DESC LIMIT 1), 'Only from far away', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Before opening a closed door in a fire, you should...' ORDER BY id DESC LIMIT 1), 'Kick it open', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Before opening a closed door in a fire, you should...' ORDER BY id DESC LIMIT 1), 'Touch it with the back of your hand', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Before opening a closed door in a fire, you should...' ORDER BY id DESC LIMIT 1), 'Open it fully', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Before opening a closed door in a fire, you should...' ORDER BY id DESC LIMIT 1), 'Lean on it', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Who starts most forest fires?' ORDER BY id DESC LIMIT 1), 'People, often by accident', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Who starts most forest fires?' ORDER BY id DESC LIMIT 1), 'The moon', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Who starts most forest fires?' ORDER BY id DESC LIMIT 1), 'The rain', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'Who starts most forest fires?' ORDER BY id DESC LIMIT 1), 'The sea', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'How can you reduce the smoke you breathe?' ORDER BY id DESC LIMIT 1), 'Cover your nose and mouth with a damp cloth or mask', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'How can you reduce the smoke you breathe?' ORDER BY id DESC LIMIT 1), 'Breathe deeply', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'How can you reduce the smoke you breathe?' ORDER BY id DESC LIMIT 1), 'Run as fast as you can', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Fire safety' ORDER BY id DESC LIMIT 1) AND question_text = 'How can you reduce the smoke you breathe?' ORDER BY id DESC LIMIT 1), 'Open all windows', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these is a landslide warning sign?' ORDER BY id DESC LIMIT 1), 'New cracks in the ground', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these is a landslide warning sign?' ORDER BY id DESC LIMIT 1), 'A clear blue sky', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these is a landslide warning sign?' ORDER BY id DESC LIMIT 1), 'A cool breeze', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Which of these is a landslide warning sign?' ORDER BY id DESC LIMIT 1), 'Birds singing', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'If a landslide is coming, where should you move?' ORDER BY id DESC LIMIT 1), 'Down the valley', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'If a landslide is coming, where should you move?' ORDER BY id DESC LIMIT 1), 'Toward the slope', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'If a landslide is coming, where should you move?' ORDER BY id DESC LIMIT 1), 'Out of its path, to higher stable ground', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'If a landslide is coming, where should you move?' ORDER BY id DESC LIMIT 1), 'Into a river', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Where is a safe place during a thunderstorm?' ORDER BY id DESC LIMIT 1), 'Under a lone tree', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Where is a safe place during a thunderstorm?' ORDER BY id DESC LIMIT 1), 'Inside a strong building', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Where is a safe place during a thunderstorm?' ORDER BY id DESC LIMIT 1), 'In an open field', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Where is a safe place during a thunderstorm?' ORDER BY id DESC LIMIT 1), 'In a pond', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'How long should you wait after the last thunder before going outside?' ORDER BY id DESC LIMIT 1), '5 minutes', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'How long should you wait after the last thunder before going outside?' ORDER BY id DESC LIMIT 1), '30 minutes', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'How long should you wait after the last thunder before going outside?' ORDER BY id DESC LIMIT 1), '1 minute', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'How long should you wait after the last thunder before going outside?' ORDER BY id DESC LIMIT 1), 'You do not need to wait', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'During a water shortage, what should get water first?' ORDER BY id DESC LIMIT 1), 'Washing cars', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'During a water shortage, what should get water first?' ORDER BY id DESC LIMIT 1), 'Drinking and cooking', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'During a water shortage, what should get water first?' ORDER BY id DESC LIMIT 1), 'Watering lawns', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'During a water shortage, what should get water first?' ORDER BY id DESC LIMIT 1), 'Filling pools', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you stop washing hands when water is scarce?' ORDER BY id DESC LIMIT 1), 'Yes', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you stop washing hands when water is scarce?' ORDER BY id DESC LIMIT 1), 'No, wash with soap using only a little water', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you stop washing hands when water is scarce?' ORDER BY id DESC LIMIT 1), 'Only on Sundays', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Should you stop washing hands when water is scarce?' ORDER BY id DESC LIMIT 1), 'Use sand instead', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'You feel strong or long earthquake shaking near the coast. What should you do?' ORDER BY id DESC LIMIT 1), 'Move to higher ground right away', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'You feel strong or long earthquake shaking near the coast. What should you do?' ORDER BY id DESC LIMIT 1), 'Wait for a warning', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'You feel strong or long earthquake shaking near the coast. What should you do?' ORDER BY id DESC LIMIT 1), 'Go swimming', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'You feel strong or long earthquake shaking near the coast. What should you do?' ORDER BY id DESC LIMIT 1), 'Go to the beach to look', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Is the first tsunami wave always the biggest?' ORDER BY id DESC LIMIT 1), 'Yes', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Is the first tsunami wave always the biggest?' ORDER BY id DESC LIMIT 1), 'No, later waves can be bigger', TRUE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Is the first tsunami wave always the biggest?' ORDER BY id DESC LIMIT 1), 'It is always the last', FALSE
UNION ALL SELECT (SELECT id FROM questions WHERE quiz_id = (SELECT id FROM quizzes WHERE title = 'Other disasters' ORDER BY id DESC LIMIT 1) AND question_text = 'Is the first tsunami wave always the biggest?' ORDER BY id DESC LIMIT 1), 'It is always small', FALSE
) v
WHERE NOT EXISTS (SELECT 1 FROM seed_history WHERE name = 'content-v2');

INSERT IGNORE INTO seed_history (name) VALUES ('content-v2');
