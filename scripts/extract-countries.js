const fs = require('fs');
const path = require('path');

const tmp = process.env.TEMP || 'C:/Users/Usama Gilani/AppData/Local/Temp';
const src = fs.readFileSync(path.join(tmp, 'traderai-form.js'), 'utf8');

const i1 = src.indexOf('a=[[');
const i2 = src.indexOf(']],o=', i1);
const tzStart = src.indexOf('o={', i2) + 2;
const tzEnd = src.indexOf('},s=', tzStart) + 1;

if (i1 < 0 || i2 < 0 || tzStart < 0 || tzEnd < 0) {
  console.error('Could not find country array or timezone map in bundle');
  process.exit(1);
}

const arr = JSON.parse(src.slice(i1 + 2, i2 + 2).replace(/`/g, '"'));
const tzMap = JSON.parse(src.slice(tzStart, tzEnd).replace(/`/g, '"'));

const out = 'export const countries = ' + JSON.stringify(arr) + ';\n' +
  'export const timezoneToCountry = ' + JSON.stringify(tzMap) + ';\n';

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'countries.js'), out);
console.log('countries:', arr.length, 'timezones:', Object.keys(tzMap).length);
