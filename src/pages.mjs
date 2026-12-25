import { site, tel } from './data/site.mjs';
import { services, clues, generalFaqs, whoDoes } from './data/services.mjs';
import { liveCities } from './data/cities.mjs';
import { sprite, bug, house, street } from './art.mjs';

// Catch gaps in a city entry at build time, before a listing can link to a missing page.
for (const c of liveCities) {
  for (const x of c.services) if (!services.some((s) => s.slug === x) || !c.notes[x]) throw Error(`${c.name}: "${x}" is not a known service or has no local note`);
  for (const a of c.areas) if (!c.services.includes(a.pest)) throw Error(`${c.name}: ${a.name} points to ${a.pest}, which is not in its services`);
}

const phoneIcon = '<svg class="ph" aria-hidden="true"><use href="#i-phone"/></svg>';
const call = (p, words = 'Call', cls = '') => `<a class="call ${cls}" href="${tel(p)}" aria-label="Call ${p}">${phoneIcon}<span>${words} <b>${p}</b></span></a>`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const lower = (s) => s[0].toLowerCase() + s.slice(1);

function shell({ path, title, desc, body, city, crumbs = [], schema = [] }) {
  const phone = city ? city.phone : site.phone, home = city ? `/${city.slug}/` : '/';
  const place = city ? `${city.name}, ${city.st}` : '';
  const nav = city
    ? [['Services', home + 'services/'], ['Neighborhoods', home + 'neighborhoods/'], ['About', home + 'about/'], ['Contact', home + 'contact/']]
    : [['Services', '/services/'], ['Cities', '/#cities'], ['Questions', '/#questions']];
  if (crumbs.length) schema.push({ '@type': 'BreadcrumbList', itemListElement: [...crumbs, [title.split(' | ')[0], path]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: site.url + u })) });
  const html = `${sprite}<a class="skip" href="#main">Skip to content</a>
${site.sample ? '<p class="sample">Design preview. The name, cities and phone numbers are samples.</p>' : ''}
<header class="top"><a class="logo" href="${home}"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3L38 18V37H2V18z" fill="#e4553a"/><path d="M12 20h16v17H12z" fill="#ffd96b"/><path d="M20 20v17M12 28h16" stroke="#e4553a" stroke-width="2.500"/></svg><span>${site.short}${city ? `<small>${place}</small>` : '<small>Pest Control</small>'}</span></a>
<nav aria-label="Main">${nav.map(([n, u]) => `<a href="${u}"${u === path ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>${call(phone, '', 'sm')}</header>
<main id="main">${crumbs.length ? `<p class="crumbs">${crumbs.map(([n, u]) => `<a href="${u}">${n}</a>`).join(' <span>/</span> ')}</p>` : ''}${body}</main>
<section class="last"><div class="crawl" aria-hidden="true">${['ant', 'roach', 'spider', 'bedbug', 'termite', 'wasp'].map((b) => bug(b)).join('')}</div><h2>${city ? `Pest trouble in ${city.name}?` : 'Seen something? Call now.'}</h2><a class="huge" href="${tel(phone)}" aria-label="Call ${phone}">${phoneIcon}${phone}</a><p>${city ? `We’ll connect you with a local licensed pest control company in ${city.name}.` : 'Tell us what you saw and where you are. We’ll connect you with a local licensed pest control company.'}</p></section>
<footer><div><b>${site.name}</b><p>We connect you with local licensed pest control companies. They inspect, quote and do the work.</p>${call(phone, '', 'sm')}</div>
<div><b>${city ? `Services in ${city.name}` : 'Services'}</b><ul>${menu(city).map((s) => `<li><a href="${city ? home : '/services/'}${s.slug}/">${s.name}</a></li>`).join('')}</ul></div>
<div><b>Cities</b><ul>${liveCities.map((c) => `<li><a href="/${c.slug}/">${c.name}, ${c.st}</a></li>`).join('')}</ul>${city ? '<p><a href="/">All cities home</a></p>' : ''}</div></footer>
<div class="bar">${call(phone, city ? city.name : 'Call now')}</div>`;
  return { path, title, desc, html, schema };
}

const faq = (list, h = 'Questions people ask', id = 'questions') => `<section class="faq" id="${id}"><h2>${h}</h2><div>${list.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;
const faqSchema = (l) => ({ '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const org = { '@type': 'Organization', '@id': site.url + '/#org', name: site.name, url: site.url + '/', telephone: site.phone, description: 'Connects people with local licensed pest control companies.' };
const svcSchema = (name, city, desc) => ({ '@type': 'Service', name, description: desc, serviceType: 'Pest control', broker: { '@type': 'Organization', name: site.name, url: site.url + '/', telephone: city ? city.phone : site.phone }, ...(city ? { areaServed: { '@type': 'City', name: `${city.name}, ${city.st}` } } : {}) });

const menu = (city) => (city ? city.services.map((x) => services.find((s) => s.slug === x)) : services);
const art = (s) => bug(s.art, s.still ? 'still' : '');
const wallpaper = (base, skip, phone, city) => { const list = menu(city).filter((s) => s.slug !== skip), n = list.length; return `<div class="walls">${list.map((s) => `<a href="${base}${s.slug}/" style="--c:${s.color}"><h3>${s.name}</h3><p>${s.line}</p>${art(s)}</a>`).join('')}${n % 4 ? `<a class="ring" style="--w:${4 - n % 4};--m:${2 - n % 2}" href="${tel(phone)}"><h3>Not sure what it is?</h3><p>Call and describe it.</p><b>${phone}</b>${phoneIcon}</a>` : ''}</div>`; };
const trail = '<div class="trail" aria-hidden="true"></div>';

const steps = (phone) => `<section class="how"><h2>How the call goes</h2><svg class="cord" viewBox="0 0 1200 120" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><path pathLength="1" d="M0 60${Array.from({ length: 56 }, () => 'c22-52 34-52 30 0s-14 40-8 0').join('')}"/></svg><ol>
<li><h3>Say what you’re seeing</h3><p>What it looks like, where in the house, and when you first noticed it. A guess is fine.</p></li><li><h3>Get connected</h3><p>We connect you with a local licensed pest control company that treats that pest in your part of town.</p></li><li><h3>Set up the visit</h3><p>You agree on the time, price and details with the company that does the work.</p></li></ol>${call(phone, 'Start with a call')}</section>`;

function home() {
  const first = services.find((s) => s.slug === clues[0][1]);
  const body = `<section class="hero"><div class="say"><h1>Pest control for whatever’s in your house</h1><p>Mice in the attic, ants on the counter, wasps by the door. Call and tell us what you’re seeing. We’ll connect you with a local licensed exterminator.</p>${call(site.phone, 'Call')}<a class="more" href="#cities">Find your city’s number</a></div>
<div class="scene">${house()}<div class="panel" aria-live="polite"><p class="tip">Tap a room to turn the light on</p><h2></h2><p class="sign"></p><a class="go" href="/services/">See signs and treatment</a></div></div></section>${trail}
<section class="clues"><div><h2>What are you noticing?</h2><p>Pick the closest one. It tells you what you’re likely dealing with.</p><div class="chips" role="group" aria-label="Signs">${clues.map(([t, s], i) => `<button type="button" id="clue-${i}" data-s="${s}" aria-pressed="${!i}">${t}</button>`).join('')}</div></div>
<div class="answer" aria-live="polite" style="--c:${first.color}">${bug(first.art)}<div><p>Most likely</p><h3>${first.pest}</h3><p class="line">${first.intro}</p><a class="go" href="/services/${first.slug}/">${first.name}</a></div></div></section>
<section class="svc" id="services"><h2>Pest control services</h2>${wallpaper('/services/', '', site.phone)}</section>
${steps(site.phone)}
<section class="cities" id="cities"><div><h2>Find your city</h2><p>Each city has its own pages and its own phone number.</p><label for="cityq">City name</label><input id="cityq" type="search" placeholder="Start typing" autocomplete="off"></div><ul>${liveCities.map((c) => `<li data-q="${c.name.toLowerCase()} ${c.areas.map((a) => a.name.toLowerCase()).join(' ')}"><a class="cname" href="/${c.slug}/">${c.name}<small>${c.st}</small></a><span>${c.areas.map((a) => a.name).join(', ')}</span>${call(c.phone, '', 'sm')}</li>`).join('')}<li class="none" hidden>Not listed yet. Call the main line and ask. ${call(site.phone, '', 'sm')}</li></ul></section>
${faq(generalFaqs)}`;
  return shell({ path: '/', title: `Pest Control Services & Exterminators | ${site.name}`, desc: 'Pest control for ants, roaches, termites, mice, bed bugs, wasps, spiders and mosquitoes. Call and we’ll connect you with a local licensed company.', body, schema: [org, { '@type': 'WebSite', name: site.name, url: site.url + '/' }, faqSchema(generalFaqs)] });
}

function servicePage(s, city) {
  const phone = city ? city.phone : site.phone, base = city ? `/${city.slug}/` : '/services/';
  const inCity = city ? ` in ${city.name}, ${city.st}` : '';
  const w = { signs: `Signs of ${lower(s.pest)}`, tick: 'Tick what you’ve noticed at home.', one: `sign of ${lower(s.pest)}`, many: `signs of ${lower(s.pest)}`, why: city ? `Why ${lower(s.pest)} show up` : `About ${lower(s.pest)}`, local: s.pest, safe: 'Is it safe for kids and pets?', ...s.words };
  const offers = liveCities.filter((c) => c.services.includes(s.slug));
  const near = city ? city.areas.filter((a) => a.pest === s.slug) : [];
  const body = `<section class="shero" style="--c:${s.color}"><div><h1>${s.name}${inCity}</h1><p>${s.line} ${city ? `Call and we’ll connect you with a licensed pest control company in ${city.name}.` : 'Call and we’ll connect you with a local licensed pest control company.'}</p>${call(phone, 'Call')}</div><div class="big" aria-hidden="true">${art(s)}</div></section>
<section class="signs" style="--c:${s.color}"><div><h2>${w.signs}</h2><p>${w.tick}</p><div class="ticks">${s.signs.map((t, i) => `<label for="sign-${i}"><input type="checkbox" id="sign-${i}"><span>${t}</span></label>`).join('')}</div></div>
<div class="tally" aria-live="polite" data-one="${w.one}" data-many="${w.many}"><div class="meter" aria-hidden="true">${s.signs.map(() => bug(s.art)).join('')}</div><h3>Nothing ticked yet</h3><p>Even one is worth a call. Tick any that fit and read them out when you ring.</p>${call(phone, 'Call')}</div></section>
<section class="text ${city ? 'two' : ''}">${city ? `<div><h2>${w.local} in ${city.name}</h2><p>${city.notes[s.slug]}</p>${near.map((a) => `<p><b>${a.name}:</b> ${lower(a.note)}</p>`).join('')}</div>` : ''}<div><h2>${w.why}</h2><p>${s.intro}</p></div></section>
<section class="visit"><h2>What a visit usually covers</h2><p class="who">The licensed company we connect you with does the work and confirms the plan with you.</p><ol>${s.visit.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>
${s.more ? `<section class="more-info"><h2>${s.more[0]}</h2><ul>${s.more[1].map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></section>` : ''}
<section class="text two ask"><div><h2>What does ${lower(s.name)} cost?</h2><p>${s.cost}</p></div><div><h2>${w.safe}</h2><p>${s.safe}</p></div></section>
${city || !offers.length ? '' : `<section class="cities plain"><div><h2>${s.name} by city</h2></div><ul>${offers.map((c) => `<li><a class="cname" href="/${c.slug}/${s.slug}/">${c.name}<small>${c.st}</small></a><span>${s.name} in ${c.name}</span>${call(c.phone, '', 'sm')}</li>`).join('')}</ul></section>`}
${faq(s.faqs, `${s.name} questions`)}
<section class="svc"><h2>Other pest services${city ? ` in ${city.name}` : ''}</h2>${wallpaper(base, s.slug, phone, city)}</section>`;
  const desc = city ? `${s.name} in ${city.name}, ${city.st}. Get connected with a local licensed company. See the signs and what a visit covers. Call ${city.phone}.` : `${s.name}: the signs to look for, what a visit covers and answers to common questions. Call and get connected with a local licensed company.`;
  return shell({ path: `${base}${s.slug}/`, title: `${s.name}${inCity} | ${site.name}`, desc, body, city, crumbs: city ? [[city.name, base], ['Services', base + 'services/']] : [['Home', '/'], ['Services', '/services/']], schema: [svcSchema(s.name + inCity, city, desc), faqSchema(s.faqs)] });
}
const areaPanel = (c) => { const a = c.areas[0], s = services.find((x) => x.slug === a.pest); return `<div class="panel" aria-live="polite"><p class="tip">Tap a house to see what’s common there</p><h2>${a.name}: ${lower(s.pest)}</h2><p class="sign">${a.note}</p><a class="go" href="/${c.slug}/${s.slug}/">See signs and treatment</a></div>`; };

function cityPages(c) {
  const base = `/${c.slug}/`, place = `${c.name}, ${c.st}`, up = [['All cities', '/'], [c.name, base]];
  const locals = `<section class="local"><h2>What brings pests into ${c.name} homes</h2><ol>${c.local.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol></section>`;
  const simple = (slug, h1, lead, body, title, desc) => shell({ path: base + slug + '/', title: `${title} | ${site.name}`, desc, city: c, crumbs: up, body: `<section class="plainhero"><h1>${h1}</h1><p>${lead}</p>${call(c.phone, 'Call')}</section>${body}` });
  return [
    shell({ path: base, title: `Pest Control & Exterminator in ${place} | ${site.name}`, desc: `Need an exterminator in ${place}? We connect you with local licensed pest control companies for termites, bed bugs, rodents and more. Call ${c.phone}.`, city: c, schema: [svcSchema(`Pest control in ${place}`, c, c.intro), faqSchema([...c.faqs, whoDoes])],
      body: `<section class="chero"><div class="say"><h1>Pest control &amp; exterminator in ${place}</h1><p>${c.intro} Call and we’ll connect you with a local licensed pest control company.</p>${call(c.phone, `Call ${c.name}`)}</div>${street(c)}${areaPanel(c)}</section>${trail}${locals}<section class="svc" id="services"><h2>Pest control services in ${c.name}</h2>${wallpaper(base, '', c.phone, c)}</section>${steps(c.phone)}<section class="text two"><div><h2>Your ${c.name} line</h2><p>${c.about}</p></div><div><h2>Neighborhoods covered</h2><p>${c.areas.map((a) => a.name).join(', ')}.</p><a class="go" href="${base}neighborhoods/">See each neighborhood</a></div></section>${faq([...c.faqs, whoDoes], `${c.name} questions`)}` }),
    simple('services', `Pest services in ${c.name}`, 'Pick what you’re dealing with, or call and describe it. We’ll connect you with a local licensed company that handles it.', `<section class="svc"><h2 class="vh">All services</h2>${wallpaper(base, '', c.phone, c)}</section>`, `Pest Control Services in ${place}`, `Every pest control service available in ${place}. Call ${c.phone}.`),
    simple('neighborhoods', `Neighborhoods we cover in ${c.name}`, 'Every area has its usual suspects. Here is what to watch for in yours, and we’ll connect you with a local licensed company to deal with it.', `<section class="areas">${c.areas.map((a) => { const s = services.find((x) => x.slug === a.pest); return `<a href="${base}${s.slug}/" style="--c:${s.color}"><h2>${a.name}</h2><p>${a.note}</p><span class="go">${s.name}</span>${art(s)}</a>`; }).join('')}</section>`, `Neighborhoods Covered in ${place}`, `Pest control across ${c.areas.map((a) => a.name).join(', ')} in ${place}. Call ${c.phone}.`),
    simple('about', `About the ${c.name} line`, c.about, locals + steps(c.phone), `About Pest Control in ${place}`, `How the ${c.name} line connects you with local licensed pest control companies. Call ${c.phone}.`),
    simple('contact', `Call ${c.name} pest control`, `Call and we’ll connect you with a licensed pest control company that works in ${c.name}. Have these ready if you can.`, `<section class="visit"><h2>Before you call</h2><ol><li><h3>What you saw</h3><p>Size, color, how many, or a photo you can describe.</p></li><li><h3>Where it was</h3><p>The room, and whether it was near water, food or wood.</p></li><li><h3>Your neighborhood</h3><p>${c.areas.map((a) => a.name).join(', ')} or close by.</p></li></ol></section>${faq(c.faqs, `${c.name} questions`)}`, `Contact Pest Control in ${place}`, `Call ${c.phone} to get connected with a licensed pest control company in ${place}.`),
    ...menu(c).map((s) => servicePage(s, c)),
  ];
}
export const pages = [
  home(),
  shell({ path: '/services/', title: `Pest Control Services | ${site.name}`, desc: 'All pest control services: termites, bed bugs, rodents, roaches, ants, spiders, wasps, bees and mosquitoes, plus emergency and commercial visits.', crumbs: [['Home', '/']], body: `<section class="plainhero"><h1>Pest control services</h1><p>Pick what you’re dealing with, or call and describe it. We’ll connect you with a local licensed company that handles it.</p>${call(site.phone, 'Call')}</section><section class="svc"><h2 class="vh">All services</h2>${wallpaper('/services/', '', site.phone)}</section>` }),
  ...services.map((s) => servicePage(s)),
  ...liveCities.flatMap(cityPages),
];
export const notFound = shell({ path: '/404.html', title: `Page not found | ${site.name}`, desc: '', body: `<section class="plainhero"><h1>Nothing in this room</h1><p>That page isn’t here. Go back home or call.</p><a class="go" href="/">Home page</a> ${call(site.phone, 'Call')}</section>` });
export { esc };
export const serviceLinks = liveCities.map((c) => ({ city: `${c.name}, ${c.st}`, phone: c.phone, links: menu(c).map((s) => [s.name, `${site.url}/${c.slug}/${s.slug}/`]) }));
export const clientData = Object.fromEntries(services.map((s) => [s.slug, { name: s.name, pest: s.pest, where: s.where, line: s.line, intro: s.intro, art: s.art, color: s.color }]));
