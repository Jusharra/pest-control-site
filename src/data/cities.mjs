// One entry here = one full city section: home, services, neighborhoods, about, contact and every city service page.
// services is that city's own list, in the order shown. Each one gets a page at /<city>/<service>/ and needs a line in notes.
// `npm run links` prints every service link for a city, ready to paste into its Google listing.
// live:false takes the whole city off the site. phone is used on every button in that city.
export const cities = [
  {
    slug: 'sample-city-st', name: 'Sample City', st: 'ST', live: true, phone: '(555) 555-0142',
    services: ['emergency-pest-control', 'termite-treatment', 'termite-inspection', 'bed-bug-treatment', 'rodent-control', 'cockroach-control', 'ant-control', 'wasp-nest-removal', 'bee-removal', 'mosquito-control', 'spider-control', 'commercial-pest-control'],
    intro: 'Older homes downtown, new builds on the edge of town and a river through the middle. Each part of Sample City gets its own kind of pest trouble.',
    about: 'This line is only for Sample City. When you call it, you are talking about your street and your kind of house. We connect you with a local licensed pest control company that works here, and they do the job.',
    local: [['Near the river', 'Damp ground and still water bring mosquitoes in the warm months and termites all year.'], ['Older streets', 'Settled foundations and original woodwork leave gaps that mice and ants use.'], ['New builds', 'Freshly turned soil pushes ants and spiders toward the nearest house.']],
    areas: [
      { name: 'Old Town', pest: 'rodent-control', note: 'Shared walls and older foundations make it easy for mice to move from house to house.' },
      { name: 'Riverside', pest: 'mosquito-control', note: 'Low ground holds water after rain, and mosquitoes follow.' },
      { name: 'Oak Hill', pest: 'termite-treatment', note: 'Big trees, wood decks and shaded soil suit termites.' },
      { name: 'Northgate', pest: 'cockroach-control', note: 'Apartment plumbing gives roaches a path between units.' },
      { name: 'Mill District', pest: 'spider-control', note: 'Converted warehouses have the high, quiet corners spiders like.' },
      { name: 'Fairview', pest: 'ant-control', note: 'New lawns and paving put ant colonies right beside the house.' },
    ],
    notes: {
      'rodent-control': 'In Sample City, calls about mice tend to come from Old Town first, where row houses share walls. If your neighbor has them, check your own attic and the gap under the back door.',
      'bed-bug-treatment': 'Apartments around Northgate and the Mill District share walls and laundry rooms, so bed bugs can move between units. Mention it if you live in a shared building.',
      'cockroach-control': 'Northgate’s apartment blocks are where roaches spread most easily in Sample City, because the plumbing runs between units. Treating one kitchen alone may not be enough.',
      'ant-control': 'In Fairview, new lawns and paving disturb the soil and ants head for the nearest kitchen. In Old Town they come through settled foundations.',
      'spider-control': 'The Mill District’s high ceilings and brick walls give spiders plenty of quiet corners. Around Riverside, porch lights draw the insects they eat.',
      'termite-treatment': 'Oak Hill has the mix termites like: mature trees, shaded soil and wood decks close to the ground. Homes by the river stay damp enough for them too.',
      'wasp-nest-removal': 'Oak Hill’s deep eaves and Old Town’s porch roofs are the usual nesting spots in Sample City. Look up before you put a ladder against the house.',
      'mosquito-control': 'Riverside yards sit low and hold water after a storm. Walk yours the morning after rain and empty anything that filled up.',
      'termite-inspection': 'If you are buying in Oak Hill or Old Town, get the wood looked at early. Decks, porch posts and original floor beams are the first places to check.',
      'bee-removal': 'Old Town’s brick walls and unused chimneys give honey bees a dry place to build. In Fairview, swarms tend to rest on young street trees in spring.',
      'emergency-pest-control': 'Tell us your Sample City neighborhood first. Old Town and the Mill District have narrow streets, so mention parking and gate codes too.',
      'commercial-pest-control': 'Mill District kitchens and Northgate apartment blocks bring different problems. Say which kind of building you run so we connect you with the right company.',
    },
    faqs: [['Which parts of Sample City do you cover?', 'Old Town, Riverside, Oak Hill, Northgate, the Mill District and Fairview. If you are just outside, call and ask.'], ['Is this number only for Sample City?', 'Yes. Every call button on these pages rings the Sample City line.'], ['I rent. Can I still call?', 'Yes. Let your landlord know as well, since pests in shared buildings often need more than one unit looked at.']],
  },
  {
    slug: 'example-bay-st', name: 'Example Bay', st: 'ST', live: true, phone: '(555) 555-0187',
    services: ['mosquito-control', 'termite-treatment', 'bed-bug-treatment', 'emergency-pest-control', 'cockroach-control', 'ant-control', 'rodent-control', 'wasp-nest-removal', 'spider-control', 'commercial-pest-control'],
    intro: 'Salt air, sandy soil and warm evenings. Example Bay is good to live in, and pests think so too.',
    about: 'This line is only for Example Bay. Call it and we connect you with a local licensed pest control company that works along the bay. They inspect, quote and do the job.',
    local: [['By the water', 'Marsh and still water behind the beach keep mosquitoes close.'], ['Raised homes', 'Open space under the house shelters rodents and hides termite tubes.'], ['Seasonal rentals', 'Guests come and go, and bed bugs sometimes arrive with the luggage.']],
    areas: [
      { name: 'Harbor Point', pest: 'cockroach-control', note: 'Warm, humid kitchens near the docks suit roaches.' },
      { name: 'Dune Park', pest: 'ant-control', note: 'Sandy soil is easy digging, so ant colonies spread fast.' },
      { name: 'Marsh End', pest: 'mosquito-control', note: 'Still water behind the houses keeps mosquitoes close.' },
      { name: 'Lantern Street', pest: 'bed-bug-treatment', note: 'Busy rentals mean more luggage and more chances for bed bugs.' },
      { name: 'Pinewood', pest: 'termite-treatment', note: 'Pine stumps and timber decks give termites a start.' },
    ],
    notes: {
      'rodent-control': 'Many Example Bay homes are raised, and the space underneath gives rats and mice shelter. Check the vents and the point where pipes enter the floor.',
      'bed-bug-treatment': 'On Lantern Street, rentals turn over every week in season. If you host guests, check the mattress seams between stays.',
      'cockroach-control': 'Humidity around Harbor Point keeps roaches active for more of the year. Fixing a slow leak helps as much as anything.',
      'ant-control': 'Dune Park’s sandy soil is easy for ants to tunnel through, so one colony can surface in several places around a house.',
      'spider-control': 'Outdoor lights along the bay pull in moths, and spiders set up beside them. Porches and boat sheds are the usual places.',
      'termite-treatment': 'Pinewood has old stumps and timber decks close to the ground. Look for mud tubes on the posts under a raised home.',
      'wasp-nest-removal': 'Sheltered decks and dock boxes are favorite nest sites in Example Bay. Open lids slowly in late summer.',
      'mosquito-control': 'Marsh End backs onto still water, so clearing your own yard is step one and treating the shady edges is step two.',
      'emergency-pest-control': 'Guests arriving on Lantern Street tonight? Say so when you call. For homes along Harbor Point, mention any gate or dock access.',
      'commercial-pest-control': 'Harbor Point restaurants deal with roaches and flies for more of the year. Rental managers on Lantern Street mostly call about bed bugs between guests.',
    },
    faqs: [['Which parts of Example Bay do you cover?', 'Harbor Point, Dune Park, Marsh End, Lantern Street and Pinewood. If you are nearby, call and ask.'], ['Can you help with a vacation rental?', 'Yes. Say when the place is empty so a visit can be planned between guests.'], ['Is this number only for Example Bay?', 'Yes. Every call button on these pages rings the Example Bay line.']],
  },
];
export const liveCities = cities.filter((c) => c.live);
