const ap = require('aircodes/data/airports.json');
const emoji = require('country-emoji');

const countries = new Set(ap.map(a => a.country).filter(Boolean));
let missing = 0;
let ok = 0;
for (const c of countries) {
  if (emoji.flag(c)) ok++;
  else { missing++; console.log('Missing:', c); }
}
console.log(`OK: ${ok}, Missing: ${missing}`);
