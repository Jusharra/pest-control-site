// Each entry makes /services/<slug>/ and /<city>/<slug>/ for every live city.
export const services = [
  {
    slug: 'rodent-control', name: 'Rodent control', pest: 'Mice and rats', art: 'mouse', where: 'Attic', color: '#f3b9a2',
    line: 'Scratching overhead once the house goes quiet.',
    intro: 'Mice and rats come in for warmth, food and somewhere to nest. A mouse can squeeze through a gap about as wide as a pencil, so finding the way in matters as much as clearing out the ones already inside.',
    signs: ['Scratching in the ceiling or walls at night', 'Small dark droppings along walls or in drawers', 'Chewed food packets, wires or wood', 'Greasy rub marks along baseboards', 'Shredded paper or insulation'],
    visit: [['Find the way in', 'Gaps around pipes, vents, doors and the roofline are checked first.'], ['Clear the house', 'Traps go where the activity is, away from kids and pets.'], ['Close it up', 'Entry points get sealed so the next one has nowhere to go.']],
    faqs: [['How do I know if it is mice or rats?', 'Droppings are the easiest clue. Mouse droppings are about the size of a grain of rice, and rat droppings are noticeably larger. Tell us what you found when you call.'], ['Why do I only hear them at night?', 'Mice and rats are mostly active after dark. Noise during the day can mean there are more of them competing for food.'], ['What should I do before someone comes out?', 'Put food in sealed containers, note where you heard or saw them, and leave droppings where they are so the activity can be traced.']],
  },
  {
    slug: 'bed-bug-treatment', name: 'Bed bug treatment', pest: 'Bed bugs', art: 'bedbug', where: 'Bedroom', color: '#f7c9cf',
    line: 'Bites in a row and specks along the mattress seam.',
    intro: 'Bed bugs travel in luggage, used furniture and bags, then settle close to where people sleep. They hide in seams and cracks, which is why the whole room needs attention and not only the mattress.',
    signs: ['Itchy bites in a line or cluster', 'Rust-colored or dark specks on sheets', 'Pale shed skins along mattress seams', 'Small flat brown bugs in the bed frame', 'A musty, sweet smell in the room'],
    visit: [['Inspect the room', 'Mattress, frame, headboard, outlets and nearby furniture are checked.'], ['Treat every hiding spot', 'The method depends on the room and how far they have spread.'], ['Check again', 'Eggs can hatch later, so a follow-up look is a normal part of the job.']],
    faqs: [['Do I have to throw out my mattress?', 'Often not. Hold off until the room has been inspected, because moving a mattress through the house can spread them.'], ['Does having bed bugs mean my home is dirty?', 'No. They follow people and belongings, and turn up in spotless homes too.'], ['Should I sleep in another room?', 'It is usually better to stay put. Bed bugs can follow you and start in a second room.']],
  },
  {
    slug: 'cockroach-control', name: 'Cockroach control', pest: 'Cockroaches', art: 'roach', where: 'Bathroom', color: '#a9d8d2',
    line: 'Something runs when the light comes on.',
    intro: 'Cockroaches want water, warmth and crumbs, so bathrooms and kitchens suit them well. They spend most of the day hidden in tight gaps. Seeing one in daylight often means those gaps are filling up.',
    signs: ['Roaches scattering when a light comes on', 'Droppings that look like pepper or coffee grounds', 'Brown egg cases behind appliances', 'A stale, oily smell in cabinets', 'Smear marks near pipes and drains'],
    visit: [['Track them down', 'Under sinks, behind appliances and around plumbing.'], ['Treat the nest areas', 'Bait and targeted treatment go where they hide.'], ['Cut off the supply', 'You get a short list of leaks, gaps and food sources to fix.']],
    faqs: [['I only saw one. Is that a problem?', 'It can be. Roaches hide in groups, so one in the open is worth a call.'], ['Will store-bought spray fix it?', 'Spray kills the ones you can see and can push the rest deeper into the walls. Skip it before a visit if you can.'], ['Do I need to empty my cabinets?', 'It depends on the treatment. You will be told what to clear before the visit.']],
  },
  {
    slug: 'ant-control', name: 'Ant control', pest: 'Ants', art: 'ant', where: 'Kitchen', color: '#ffd35c',
    line: 'A line across the counter that keeps coming back.',
    intro: 'The ants on your counter are only the ones out looking for food. The colony is somewhere else, often outside or inside a wall. Wiping the trail away clears the counter for a day. Getting to the colony is what ends it.',
    signs: ['A steady trail along counters or baseboards', 'Ants around pet bowls, sinks or bins', 'Small piles of dirt by cracks or paving', 'Fine sawdust near window or door frames', 'Winged ants indoors'],
    visit: [['Follow the trail', 'The line is traced back to where they get in and where they nest.'], ['Treat the colony', 'Bait goes back to the nest with the workers.'], ['Block the route', 'Cracks and gaps on the trail get closed.']],
    faqs: [['Why do they keep coming back after I clean?', 'Ants leave a scent trail for each other. Cleaning removes some of it, but the colony keeps sending more until it is treated.'], ['Are winged ants the same as termites?', 'No. Ants have a pinched waist and bent antennae. Termites have a straight body and straight antennae. If you are not sure, describe it on the call.'], ['Should I spray them first?', 'Try not to. Spraying the trail can make the colony split up or move, and it hides the route.']],
  },
  {
    slug: 'spider-control', name: 'Spider control', pest: 'Spiders', art: 'spider', where: 'Living room', color: '#b9c9f2',
    line: 'Webs that are back a day after you cleared them.',
    intro: 'Spiders go where there are other insects to eat. If webs keep coming back in the same corners, something is feeding them. Treating both the spiders and their food supply is what keeps the corners clear.',
    signs: ['New webs in corners within days', 'Egg sacs, like small balls of silk', 'Spiders in basements, garages or closets', 'More small flying insects near lights', 'Webs around outdoor lights and eaves'],
    visit: [['Work out what it is', 'Most house spiders are harmless. The visit sorts out which ones you have.'], ['Clear webs and egg sacs', 'Corners, eaves, garages and storage areas.'], ['Remove the food source', 'The insects drawing them in get treated too.']],
    faqs: [['How can I tell if a spider is dangerous?', 'It is hard to be sure from a glance. Do not handle it. Take a photo from a safe distance and describe it when you call.'], ['What if I have been bitten?', 'Contact a doctor or poison control first, especially with strong pain, spreading redness or trouble breathing.'], ['Why are there more in the fall?', 'Many spiders mature then, and males wander indoors looking for a mate.']],
  },
  {
    slug: 'termite-control', name: 'Termite control', pest: 'Termites', art: 'termite', where: 'Crawl space', color: '#e6bd86',
    line: 'Mud tubes on the foundation, wood that sounds hollow.',
    intro: 'Termites eat wood from the inside, so a beam can look fine and still be hollow. They stay out of sight for a long time. An early inspection is the cheapest point to catch them.',
    signs: ['Pencil-wide mud tubes on the foundation', 'Wood that sounds hollow when tapped', 'Piles of wings on windowsills', 'Paint that bubbles or looks water damaged', 'Doors or windows that start to stick'],
    visit: [['Inspect the structure', 'Foundation, crawl space, attic and any wood touching soil.'], ['Choose the treatment', 'Soil treatment, bait stations or wood treatment, depending on the type.'], ['Keep watch', 'Follow-up checks show whether the colony is gone.']],
    faqs: [['How fast do termites do damage?', 'It depends on the type and the size of the colony. Damage builds quietly over months and years, so it pays to look early.'], ['I found wings but no bugs. Is that termites?', 'It could be. Termites drop their wings after they swarm. Keep a few in a bag for the inspection.'], ['Can I break the mud tubes myself?', 'Leave them if you can. They show where the termites are travelling.']],
  },
  {
    slug: 'wasp-removal', name: 'Wasp nest removal', pest: 'Wasps', art: 'wasp', where: 'Eaves', color: '#ffc14a',
    line: 'Steady traffic in and out of one spot on the roofline.',
    intro: 'Wasps defend their nest, and they can sting more than once. Nests under eaves, in wall gaps or in the ground get busier through the summer, so a small one is easier to deal with than a late one.',
    signs: ['Wasps flying in and out of one spot', 'A gray papery nest under eaves or decking', 'Buzzing inside a wall or ceiling', 'Wasps around bins and outdoor food', 'A hole in the lawn with wasps coming and going'],
    visit: [['Find every nest', 'There can be more than one, so the whole exterior gets a look.'], ['Treat and remove', 'It is done with protective gear and from a safe distance.'], ['Stop a repeat', 'Gaps and sheltered spots that suit a nest are pointed out.']],
    faqs: [['Can I knock the nest down myself?', 'It is risky. Disturbed wasps attack as a group. Keep people and pets away and call.'], ['What if someone is allergic?', 'Keep them well away from the area. If someone has been stung and has trouble breathing or swelling of the face, call 911.'], ['Are they wasps or bees?', 'Wasps are smooth with a narrow waist. Honey bees are rounder and fuzzy. Say what you see, because bees are handled differently.']],
  },
  {
    slug: 'mosquito-control', name: 'Mosquito control', pest: 'Mosquitoes', art: 'mosquito', where: 'Yard', color: '#a8d59b',
    line: 'Nobody lasts ten minutes in the backyard.',
    intro: 'Mosquitoes lay eggs in still water, and a bottle cap can hold enough. Clearing the water and treating the shady places where adults rest gives you the yard back.',
    signs: ['Bites whenever you sit outside', 'Mosquitoes in shade during the day', 'Wrigglers in buckets, gutters or planters', 'Puddles that stay for days after rain', 'More bites at dawn and dusk'],
    visit: [['Walk the yard', 'Every spot that holds water gets found.'], ['Treat where they rest', 'Shrubs, fence lines and shaded areas.'], ['Break the cycle', 'Standing water is emptied or treated so new ones do not hatch.']],
    faqs: [['How often does a yard need treating?', 'It depends on the season, rain and what is nearby. You can talk through one visit or repeat visits on the call.'], ['What can I do today?', 'Empty anything holding water: buckets, saucers, toys, gutters and bird baths.'], ['Is it only a summer problem?', 'It depends on where you live. Warmer places can have mosquitoes for much of the year.']],
  },
];

// The "what are you noticing?" picker on the home page.
export const clues = [
  ['Scratching at night', 'rodent-control'], ['Bites in a row', 'bed-bug-treatment'], ['A trail on the counter', 'ant-control'],
  ['Mud tubes outside', 'termite-control'], ['Something ran under the fridge', 'cockroach-control'], ['A papery nest', 'wasp-removal'],
  ['Webs in every corner', 'spider-control'], ['Can’t sit in the yard', 'mosquito-control'], ['Hollow-sounding wood', 'termite-control'], ['Droppings in a drawer', 'rodent-control'],
];
export const generalFaqs = [
  ['What happens when I call?', 'You tell us what you are seeing and where you live. We match you with a local pest control pro who handles that problem and set up the next step with you.'],
  ['I don’t know what pest it is. Can I still call?', 'Yes. Describe what you saw, heard or found and where in the house it was. That is usually enough to get started.'],
  ['Which cities do you cover?', 'Every city we cover is listed on this page with its own number. Pick yours to reach the right team directly.'],
  ['What should I do before the visit?', 'Take photos, note where and when you noticed it, and avoid spraying. Spray can scatter pests and make them harder to trace.'],
];
