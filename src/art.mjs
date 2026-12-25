// All illustration for the site, drawn in code.
import { services } from './data/services.mjs';

const pts = (list) => list.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join('');
// Six legs as two alternating tripods, so they walk properly.
function legs6(L, w, color) {
  const l = (i) => `<path d="${pts(L[i])}"/>`;
  const r = (i) => `<g transform="translate(100 0) scale(-1 1)">${l(i)}</g>`;
  return `<g fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"><g class="la">${l(0)}${r(1)}${l(2)}</g><g class="lb">${r(0)}${l(1)}${r(2)}</g></g>`;
}
const mirror = (s) => s + `<g transform="translate(100 0) scale(-1 1)">${s}</g>`;

const bugs = {
  ant: legs6([[[45, 37], [31, 31], [20, 14]], [[44, 42], [27, 45], [13, 56]], [[45, 47], [30, 60], [23, 84]]], 3, '#5b1d14') +
    `<g fill="none" stroke="#5b1d14" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${mirror('<path d="M46 19L36 13L33 2"/>')}</g>
    <ellipse cx="50" cy="72" rx="14" ry="18" fill="#7c2a1c"/><path d="M50 54a14 18 0 0 1 0 36a22 24 0 0 0 0-36" fill="#5b1d14"/><path d="M37.500 66q12.500 5 25 0M36.500 75q13.500 5 27 0" stroke="#4a150e" stroke-width="1.600" fill="none"/><ellipse cx="44" cy="64" rx="3" ry="5" fill="#c4614a"/>
    <circle cx="50" cy="53" r="4" fill="#5b1d14"/><ellipse cx="50" cy="41" rx="8" ry="11.500" fill="#7c2a1c"/><ellipse cx="47" cy="37" rx="2.200" ry="4.500" fill="#c4614a"/>
    <path d="M50 14c8 0 12 5 11 11s-6 8-11 8s-10-2-11-8s3-11 11-11z" fill="#8c3322"/>${mirror('<circle cx="41.500" cy="22" r="2.200" fill="#210704"/><path d="M47 14q-3-4-1-7" stroke="#5b1d14" stroke-width="2.200" fill="none"/>')}`,
  roach: legs6([[[38, 36], [22, 28], [13, 12]], [[35, 50], [16, 52], [5, 66]], [[37, 62], [18, 74], [13, 97]]], 3.2, '#4a2010') +
    `<g fill="none" stroke="#4a2010" stroke-width="1.700" stroke-linecap="round">${mirror('<path d="M46 14C38 4 24 4 14-6"/>')}</g>
    <path d="M50 24c17 0 24 14 23 33c-1 20-12 38-23 41c-11-3-22-21-23-41c-1-19 6-33 23-33z" fill="#8a3f1c"/><path d="M50 24c17 0 24 14 23 33c-1 20-12 38-23 41c8-22 8-52 0-74z" fill="#6d2e13"/>
    <path d="M50 34v62M50 42q-12 8-17 30M50 42q12 8 17 30M50 56q-8 8-11 26M50 56q8 8 11 26" stroke="#4f200c" stroke-width="1.400" fill="none"/><path d="M34 42q-4 10-2 24" stroke="#cf8350" stroke-width="3" stroke-linecap="round" fill="none"/>
    <ellipse cx="50" cy="15" rx="8" ry="6" fill="#4a2010"/><path d="M50 14c14 0 21 7 20 14s-9 9-20 9s-19-2-20-9s6-14 20-14z" fill="#c77b3f"/><path d="M43 22q4-4 7 0q3-4 7 0q2 8-7 9q-9-1-7-9z" fill="#5f2a11"/>`,
  termite: legs6([[[45, 36], [34, 31], [27, 20]], [[44, 41], [31, 43], [22, 52]], [[45, 46], [33, 55], [28, 68]]], 3, '#c98f45') +
    `<g fill="none" stroke="#c98f45" stroke-width="3" stroke-dasharray=".1 4" stroke-linecap="round">${mirror('<path d="M46 14Q38 6 37-4"/>')}</g>
    <path d="M50 46c12 0 17 13 16 26s-8 22-16 22s-15-9-16-22s4-26 16-26z" fill="#fbe7bf"/><path d="M50 46c12 0 17 13 16 26s-8 22-16 22c9-14 9-34 0-48z" fill="#ecc98a"/>
    <path d="M37 56q13 5 26 0M34.500 65q15.500 5 31 0M34.500 74q15.500 5 31 0M37 83q13 5 26 0" stroke="#cf9d55" stroke-width="1.800" fill="none"/><path d="M42 34h16l3 14H39z" fill="#f3d59c"/><path d="M43 41h14" stroke="#cf9d55" stroke-width="1.600"/>
    <path d="M50 11c9 0 12 7 12 13s-5 11-12 11s-12-5-12-11s3-13 12-13z" fill="#e09a3e"/><path d="M50 11c9 0 12 7 12 13s-5 11-12 11c5-6 5-18 0-24z" fill="#c67e28"/>${mirror('<path d="M46 12Q40 5 47 1" stroke="#7a430f" stroke-width="3" fill="none" stroke-linecap="round"/>')}`,
  bedbug: legs6([[[36, 32], [22, 27], [15, 16]], [[32, 42], [15, 43], [6, 52]], [[34, 52], [17, 60], [10, 74]]], 3.4, '#7b2a1b') +
    `<g fill="none" stroke="#7b2a1b" stroke-width="2.200" stroke-linecap="round">${mirror('<path d="M46 14L37 9L33 1"/>')}</g>
    <path d="M50 28c22 0 30 18 28 36s-15 30-28 30s-26-12-28-30s6-36 28-36z" fill="#b5442b"/><path d="M50 28c22 0 30 18 28 36s-15 30-28 30c14-16 14-50 0-66z" fill="#94331f"/>
    <path d="M24 52q26 8 52 0M22 62q28 8 56 0M24 72q26 8 52 0M30 82q20 7 40 0" stroke="#752213" stroke-width="2.200" fill="none"/><path d="M31 44q-4 8-3 18" stroke="#e38a6c" stroke-width="3.400" stroke-linecap="round" fill="none"/>
    <path d="M34 38q16-10 32 0l-3 8q-13 5-26 0z" fill="#7b2210"/><path d="M50 18c13 0 20 6 19 13s-9 8-19 8s-18-1-19-8s6-13 19-13z" fill="#a83a24"/><ellipse cx="50" cy="17" rx="8" ry="7" fill="#7b2a1b"/>${mirror('<circle cx="43" cy="15" r="2.400" fill="#250803"/>')}`,
  mosquito: legs6([[[47, 38], [28, 26], [18, 2]], [[46, 42], [22, 46], [4, 34]], [[47, 46], [26, 66], [16, 98]]], 1.7, '#38302c') +
    `<g class="wing" fill="#eaf5f2" fill-opacity=".78" stroke="#8aa7a3" stroke-width="1">${mirror('<path d="M47 40C34 40 18 54 14 74C26 76 42 60 48 46z"/><path d="M46 43Q30 56 18 71" fill="none"/>')}</g>
    <path d="M46 48h8l-1 42q-3 6-6 0z" fill="#5b4a40"/><path d="M46.300 56h7.400M46.500 64h7M46.600 72h6.800M46.800 80h6.400" stroke="#efe3cf" stroke-width="2.400"/><ellipse cx="50" cy="40" rx="8.500" ry="10" fill="#47392f"/><path d="M47 33v13M53 33v13" stroke="#efe3cf" stroke-width="1.400"/>
    <circle cx="50" cy="25" r="6" fill="#38302c"/>${mirror('<circle cx="45.500" cy="24" r="2.600" fill="#c8402d"/><path d="M48 20Q42 14 41 5" stroke="#38302c" stroke-width="1.500" fill="none"/>')}<path d="M50 20V-2" stroke="#38302c" stroke-width="2" stroke-linecap="round"/>`,
  wasp: legs6([[[45, 35], [32, 28], [25, 15]], [[44, 40], [28, 45], [19, 58]], [[46, 45], [33, 60], [29, 80]]], 2.8, '#c9780c') +
    `<g class="wing" fill="#fff3d6" fill-opacity=".8" stroke="#b98a3c" stroke-width="1.200">${mirror('<path d="M46 36C30 30 10 38 2 54C14 64 38 54 47 42z"/><path d="M46 43C34 46 22 58 20 70C30 72 44 60 48 48z"/><path d="M44 38Q24 40 8 53" fill="none"/>')}</g>
    <path d="M50 51c13 0 17 10 15 21c-2 12-10 20-15 26c-5-6-13-14-15-26c-2-11 2-21 15-21z" fill="#ffc21f"/><path d="M37 57q13 7 26 0l2 6q-15 7-30 0zM35 69q15 7 30 0l-2 7q-13 6-26 0zM39 82q11 5 22 0l-5 8q-6 3-12 0z" fill="#2a1a0e"/>
    <path d="M48 46h4v8h-4z" fill="#2a1a0e"/><ellipse cx="50" cy="38" rx="9.500" ry="11" fill="#2a1a0e"/><path d="M42 33q8-5 16 0" stroke="#ffc21f" stroke-width="2.600" fill="none"/><path d="M50 13c9 0 12 4 11 9s-5 8-11 8s-10-3-11-8s2-9 11-9z" fill="#ffc21f"/>${mirror('<ellipse cx="41.500" cy="20" rx="3" ry="5" fill="#2a1a0e"/><path d="M46 14Q38 8 37-1" stroke="#2a1a0e" stroke-width="2.400" fill="none" stroke-linecap="round"/>')}`,
  spider: `<g fill="none" stroke="#33283f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><g class="la"><path d="M43 34L24 22L20-2M42 42L16 46L2 66"/><g transform="translate(100 0) scale(-1 1)"><path d="M42 38L16 32L4 14M43 46L24 62L18 92"/></g></g><g class="lb"><path d="M42 38L16 32L4 14M43 46L24 62L18 92"/><g transform="translate(100 0) scale(-1 1)"><path d="M43 34L24 22L20-2M42 42L16 46L2 66"/></g></g></g>
    <path d="M50 46c17 0 22 13 20 24s-12 19-20 19s-18-8-20-19s3-24 20-24z" fill="#5a4a72"/><path d="M50 46c17 0 22 13 20 24s-12 19-20 19c11-11 11-31 0-43z" fill="#453859"/><path d="M50 52l5 8l-5 6l-5-6zM42 70q8 6 16 0M44 78q6 4 12 0" fill="#e3d3f0" stroke="#e3d3f0" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="50" cy="37" rx="11.500" ry="12" fill="#44365a"/>${mirror('<circle cx="46" cy="29" r="2.200" fill="#fff"/><circle cx="41.500" cy="32" r="1.400" fill="#fff"/><path d="M46 26q-3-6 0-9" stroke="#33283f" stroke-width="3" fill="none" stroke-linecap="round"/>')}`,
  mouse: `<path class="tail" d="M16 76C-2 78-6 60 6 54S14 34 2 32" fill="none" stroke="#e39a90" stroke-width="3.400" stroke-linecap="round"/><path d="M12 72C12 48 32 38 52 42C62 34 76 40 84 52C90 60 98 64 98 69C98 75 90 78 80 78H26C18 78 12 78 12 72z" fill="#8f8a94"/><path d="M12 72C12 60 16 53 22 48C22 64 40 72 98 69C98 75 90 78 80 78H26C18 78 12 78 12 72z" fill="#746f7b"/>
    <circle cx="66" cy="38" r="12" fill="#746f7b"/><circle cx="67" cy="39" r="8" fill="#eab0a6"/><circle cx="84" cy="57" r="3" fill="#191519"/><circle cx="85" cy="56" r="1" fill="#fff"/><circle cx="98" cy="67" r="2.800" fill="#e98a80"/><path d="M90 69l12 5M90 67l13-1M90 71l9 9" stroke="#d9d5dc" stroke-width="1"/><path d="M30 78h12M70 78h11" stroke="#eab0a6" stroke-width="4.500" stroke-linecap="round"/>`,
};
export const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries(bugs).map(([k, v]) => `<symbol id="b-${k}" viewBox="0 0 100 100" overflow="visible">${v}</symbol>`).join('')}<symbol id="i-phone" viewBox="0 0 24 24"><path d="M6.600 2.500l3 .600c.500.100.900.500 1 1l.700 3.300c.100.500-.100 1-.500 1.300L8.900 10.200a13 13 0 0 0 4.900 4.900l1.500-1.900c.300-.400.800-.600 1.300-.500l3.300.700c.500.100.900.500 1 1l.600 3c.100.700-.300 1.400-1 1.600C11 21.500 2.500 13 5 3.500c.200-.700.900-1.100 1.600-1z" fill="currentColor"/></symbol></svg>`;
export const bug = (n, cls = '') => `<svg class="bug ${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#b-${n}"/></svg>`;
const inBug = (n, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="run"><svg x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" viewBox="0 0 100 100" overflow="visible"><use href="#b-${n}"/></svg></g></g>`;

const S = Object.fromEntries(services.map((s) => [s.art, s]));
// Rooms of the cutaway house: shape = lit area, art = furniture.
const rooms = [
  { art: 'mouse', dot: [392, 150], shape: 'M392 84L668 262H116z', bg: '#f3b9a2', bug: [320, 220, 86, 0],
    in: `<path d="M392 84L668 262H640L392 104L144 262H116z" fill="#b9633f"/><path d="M392 104V262M268 182V262M516 182V262" stroke="#cf7f5a" stroke-width="9"/><circle cx="392" cy="176" r="21" fill="#2d6f78"/><path d="M392 155v42M371 176h42" stroke="#f3b9a2" stroke-width="4"/><path d="M432 212h64v50h-64z" fill="#d79352"/><path d="M432 212h64v12h-64z" fill="#b87439"/><path d="M458 212h12v26h-12z" fill="#f4dfae"/><path d="M506 228h48v34h-48z" fill="#e8ab63"/><path d="M200 262q4-22 26-20q22-4 28 20z" fill="#f8dccf"/>` },
  { art: 'bedbug', dot: [270, 300], shape: 'M140 268H402V408H140z', bg: '#f7c9cf', bug: [312, 352, 58, 70],
    in: `<path d="M166 288h58v52h-58z" fill="#2d6f78"/><path d="M166 340l24-26 14 14 10-9 10 9v12z" fill="#efe2b8"/><path d="M208 330q0-18 18-18h140q18 0 18 18v40H208z" fill="#a8484f"/><path d="M200 366h196v28H200z" fill="#fff"/><path d="M262 360q66-14 134 0v34H262z" fill="#e2707a"/><path d="M212 350q24-10 48 0v18h-48z" fill="#fff6ee"/><path d="M206 394v14M390 394v14" stroke="#7a2f38" stroke-width="8"/><path d="M152 372h36v36h-36z" fill="#c67f5b"/><path d="M160 348h20l7 18h-34z" fill="#fff1b8"/>` },
  { art: 'roach', dot: [560, 300], shape: 'M414 268H644V408H414z', bg: '#a9d8d2', bug: [470, 384, 56, 65],
    in: `<path d="M414 268H644V408H414z" fill="#a9d8d2"/><path d="M414 303H644M414 338H644M414 373H644M449 268V408M484 268V408M519 268V408M554 268V408M589 268V408M624 268V408" stroke="#8fc6bf" stroke-width="2"/><circle cx="463" cy="309" r="25" fill="#f1fbf8"/><path d="M447 318l22-24" stroke="#cfe9e4" stroke-width="5"/><path d="M436 350h54v12q0 8-10 8h-34q-10 0-10-8z" fill="#fff"/><path d="M520 356h114v14q0 28-26 28h-62q-26 0-26-28z" fill="#fff"/><path d="M520 370q0 28 26 28h62q26 0 26-28z" fill="#dceeea"/><path d="M544 398v10M610 398v10" stroke="#d79352" stroke-width="7"/><path d="M620 356v-46q0-14-15-14t-15 12" fill="none" stroke="#6c9b99" stroke-width="5"/>` },
  { art: 'ant', dot: [250, 440], shape: 'M140 420H402V560H140z', bg: '#ffd35c', bug: [322, 482, 50, 75],
    in: `<path d="M152 434h92v36h-92z" fill="#f4f0e2"/><path d="M198 434v36" stroke="#d9cfae" stroke-width="3"/><path d="M300 420v14" stroke="#7a4a1c" stroke-width="3"/><path d="M284 450q0-17 16-17t16 17z" fill="#e4553a"/><path d="M148 496H344V560H148z" fill="#2d7f86"/><path d="M144 488H350v10H144z" fill="#fff4d2"/><path d="M212 498v62M280 498v62" stroke="#1f656c" stroke-width="3"/><path d="M352 440h46v120h-46z" fill="#fff"/><path d="M352 484h46M360 456v18M360 496v24" stroke="#c9d6d4" stroke-width="4"/><path d="M178 470h26v18h-26z" fill="#e4553a"/><path d="M186 470q5-16 14-20" stroke="#4f8a4a" stroke-width="4" fill="none"/><ellipse cx="248" cy="487" rx="21" ry="5" fill="#f7b28b"/>` },
  { art: 'spider', dot: [510, 440], shape: 'M414 420H644V560H414z', bg: '#b9c9f2', bug: [606, 462, 46, 180],
    in: `<path d="M644 420h-66q32 14 34 36q24 4 32 26z" fill="#dbe4fb"/><path d="M644 420L586 432M644 420L608 452M644 420L632 480M604 429q4 12 14 14q4 12 16 16" stroke="#fff" stroke-width="2" fill="none"/><path d="M606 420v26" stroke="#fff" stroke-width="2"/><path d="M430 516q0-24 24-24h92q24 0 24 24v26H430z" fill="#df6a4d"/><path d="M420 522q0-12 12-12t12 12v14h112v-14q0-12 12-12t12 12v28H420z" fill="#c2492f"/><path d="M432 550v10M568 550v10" stroke="#5e2415" stroke-width="7"/><path d="M604 560v-52" stroke="#51422f" stroke-width="5"/><path d="M590 484h28l9 26h-46z" fill="#fff1b8"/><path d="M446 438h40v32h-40zM498 434h52v38h-52z" fill="#fff"/><path d="M451 443h30v22h-30z" fill="#e8a54a"/><path d="M503 439h42v28h-42z" fill="#4e79a8"/>` },
  { art: 'termite', dot: [392, 610], shape: 'M140 574H644V650H140z', bg: '#d9a868', bug: [250, 618, 52, 80],
    in: `<path d="M140 632H644V650H140z" fill="#8c5a34"/><path d="M140 574H644v16H140z" fill="#b87439"/><path d="M190 588h26v50h-26zM330 588h26v50h-26zM470 588h26v50h-26zM596 588h26v50h-26z" fill="#a4632f"/><path d="M200 590v46M340 590v46M480 590v46M606 590v46" stroke="#8a4f22" stroke-width="3"/><path d="M300 640q-6-22 8-30t0-22" stroke="#6f4527" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M400 600h60" stroke="#6c9b99" stroke-width="8"/>` },
];
const roomEl = (r, base) => {
  const s = S[r.art];
  return `<g class="room" data-i="${s.slug}" tabindex="0" role="button" aria-label="${s.where}: ${s.pest}" data-href="${base}${s.slug}/"><path d="${r.shape}" fill="${r.bg}"/>${r.in}<path class="shade" d="${r.shape}"/>${inBug(r.art, ...r.bug)}<g class="dot" transform="translate(${r.dot})"><circle r="13"/><circle r="6"/></g></g>`;
};
export function house(base = '/services/') {
  const w = S.wasp, m = S.mosquito;
  const stars = [[40, 60], [120, 120], [210, 50], [300, 30], [560, 50], [610, 120], [700, 200], [66, 220], [770, 60], [500, 100]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${1.5 + (i % 3) * .7}"/>`).join('');
  return `<svg class="house" viewBox="0 0 800 690" role="group" aria-label="Cutaway of a house. Choose a room to turn the light on.">
  <g fill="#cfe9dc">${stars}</g><circle cx="694" cy="104" r="42" fill="#ffeeb5"/><circle cx="678" cy="94" r="42" fill="#0f4247"/>
  <path d="M0 470q90-60 190-30t240-20t370 30v130H0z" fill="#17565a"/><path d="M0 520q130-50 300-10t500-16v90H0z" fill="#1c6563"/>
  <path d="M0 560H800V690H0z" fill="#4d2f22"/><path d="M0 556H800v20H0z" fill="#3f8a54"/><g fill="#6a4532"><circle cx="50" cy="626" r="8"/><circle cx="90" cy="660" r="5"/><circle cx="720" cy="640" r="9"/><circle cx="764" cy="608" r="5"/><circle cx="690" cy="672" r="5"/></g>
  <path d="M60 560V430" stroke="#6b4128" stroke-width="14"/><circle cx="60" cy="380" r="58" fill="#2f7a4e"/><circle cx="34" cy="418" r="38" fill="#2f7a4e"/><circle cx="88" cy="416" r="36" fill="#276943"/><circle cx="46" cy="362" r="30" fill="#4a9a60"/>
  <path d="M516 92h48v104h-48z" fill="#b34a33"/><path d="M508 84h64v16h-64z" fill="#8d3524"/>
  <path d="M126 256H658V662H126z" fill="#fff1d6"/>
  ${rooms.map((r) => roomEl(r, base)).join('')}
  <path d="M392 58L712 268L700 286L392 86L84 286L72 268z" fill="#e4553a"/><path d="M392 58L712 268L706 277L392 72z" fill="#c23f27"/>
  <g class="room out" data-i="${w.slug}" tabindex="0" role="button" aria-label="${w.where}: ${w.pest}" data-href="${base}${w.slug}/"><path d="M660 262h120v120H660z" fill="transparent"/><path d="M680 276q30 0 28 30t-22 36t-26-30t20-36z" fill="#d8cbb4"/><path d="M664 296q20 8 43 0M662 312q20 8 45 0M668 328q16 6 34 0" stroke="#a8987c" stroke-width="3" fill="none"/><circle cx="686" cy="336" r="5" fill="#4b3c2a"/><path class="shade" d="M680 276q30 0 28 30t-22 36t-26-30t20-36z"/>${inBug('wasp', 740, 334, 52, -60)}<g class="dot" transform="translate(684 306)"><circle r="13"/><circle r="6"/></g></g>
  <g class="room out" data-i="${m.slug}" tabindex="0" role="button" aria-label="${m.where}: ${m.pest}" data-href="${base}${m.slug}/"><path d="M664 430h130v136H664z" fill="transparent"/><path d="M696 510h66l-8 52h-50z" fill="#6fb3c4"/><path d="M739 510h23l-8 52h-19z" fill="#4c93a6"/><ellipse cx="729" cy="511" rx="33" ry="8" fill="#c9ecf0"/><path d="M698 510q31-46 62 0" fill="none" stroke="#a9c4c6" stroke-width="3"/><path class="shade" d="M696 504h66l-8 58h-50z"/>${inBug('mosquito', 716, 458, 60, 35)}<g class="dot" transform="translate(729 534)"><circle r="13"/><circle r="6"/></g></g>
  </svg>`;
}

// A street with one house per neighborhood, built from the city entry.
const wall = ['#f3b9a2', '#a9d8d2', '#ffd35c', '#f7c9cf', '#b9c9f2', '#e6bd86', '#a8d59b'], roof = ['#c23f27', '#2d6f78', '#a8484f', '#8d3524', '#44365a', '#7a4a1c', '#2f7a4e'];
export function street(city) {
  return `<div class="street scroll" role="group" aria-label="Neighborhoods in ${city.name}">${city.areas.map((a, i) => {
    const s = services.find((x) => x.slug === a.pest), h = [150, 190, 128, 210, 168, 140, 180][i % 7], t = 300 - h, k = i % 3;
    const top = k === 0 ? `<path d="M8 ${t + 6}L90 ${t - 62}L172 ${t + 6}z" fill="${roof[i % 7]}"/><circle cx="90" cy="${t - 20}" r="11" fill="#fff1d6"/>` : k === 1 ? `<path d="M22 ${t + 4}L46 ${t - 40}H134L158 ${t + 4}z" fill="${roof[i % 7]}"/><path d="M112 ${t - 66}h18v40h-18z" fill="#8d3524"/>` : `<path d="M14 ${t - 10}h152v20H14z" fill="${roof[i % 7]}"/><path d="M36 ${t - 26}h108v16H36z" fill="${roof[i % 7]}" opacity=".75"/>`;
    let win = '';
    for (let y = t + 26; y < 220; y += 54) for (const x of [42, 104]) win += `<path class="win" d="M${x} ${y}h34v34h-34z"/><path d="M${x + 17} ${y}v34M${x} ${y + 17}h34" stroke="#fff1d6" stroke-width="3"/>`;
    return `<button class="plot" type="button" id="area-${i}" data-name="${a.name}" data-note="${a.note}" data-pest="${s.pest}" data-href="/${city.slug}/${s.slug}/" aria-pressed="${i === 0}"><svg viewBox="0 0 180 316" aria-hidden="true">${top}<path d="M24 ${t}H156V300H24z" fill="${wall[i % 7]}"/><path d="M128 ${t}H156V300H128z" fill="#0b3a3f" opacity=".14"/>${win}<path d="M76 246h28v54H76z" fill="${roof[(i + 3) % 7]}"/><circle cx="98" cy="274" r="2.500" fill="#ffd35c"/><path d="M0 300H180v16H0z" fill="#3f8a54"/><g transform="translate(140 268)"><g class="run"><svg x="-24" y="-24" width="48" height="48" viewBox="0 0 100 100" overflow="visible"><use href="#b-${s.art}"/></svg></g></g></svg><span>${a.name}</span></button>`;
  }).join('')}</div>`;
}
