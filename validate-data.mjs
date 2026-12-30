import fs from 'node:fs';
import assert from 'node:assert/strict';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/const DATA = (\[.*?\]);\nconst PENDING/s);
assert.ok(match, 'Não foi possível localizar o array de dados embutido no HTML.');
const rows = JSON.parse(match[1]);
assert.equal(rows.length, 100, 'A dashboard deve carregar 100 registros.');

const totalRevenue = rows.reduce((sum, row) => sum + row.price, 0);
const invalidDates = rows.filter(row => row.date === 'INVALID').length;
const pendingStatuses = new Set([
  'Pending', 'Pending Approval', 'Pending Review',
  'Awaiting Delivery', 'Awaiting Pickup', 'Awaiting Review'
]);
const transitStatuses = new Set(['In Transit', 'Shipped']);
const count = predicate => rows.filter(predicate).length;

assert.ok(Math.abs(totalRevenue - 12827800.5) < 0.001, 'Faturamento total inesperado.');
assert.equal(invalidDates, 24, 'A quantidade de datas inválidas foi alterada.');
assert.equal(count(r => r.status === 'Delivered'), 41);
assert.equal(count(r => pendingStatuses.has(r.status)), 33);
assert.equal(count(r => transitStatuses.has(r.status)), 19);
assert.equal(count(r => r.status === 'Cancelled'), 7);

const texas = rows.filter(r => r.state === 'TX');
const texasRevenue = texas.reduce((sum, row) => sum + row.price, 0);
assert.equal(texas.length, 14, 'O filtro Texas deve retornar 14 vendas.');
assert.ok(Math.abs(texasRevenue - 2023400.5) < 0.001, 'Faturamento Texas inesperado.');
assert.equal(texas.filter(r => r.status === 'Delivered').length, 4);
assert.equal(texas.filter(r => pendingStatuses.has(r.status)).length, 6);
assert.equal(texas.filter(r => transitStatuses.has(r.status)).length, 4);
assert.equal(texas.filter(r => r.status === 'Cancelled').length, 0);

console.log('OK: 100 registros, faturamento, datas, grupos de status e filtro Texas validados.');
