import ap from 'aircodes/data/airports.json' assert { type: 'json' };
import { flag } from 'country-emoji';

const countries = new Set(ap.map(a => (a as any).country).filter(Boolean));
let missing = 0;
let ok = 0;
for (const c of countries) {
  if (flag(c)) ok++;
  else { missing++; console.log('Missing:', c); }
}
console.log(`OK: ${ok}, Missing: ${missing}`);
