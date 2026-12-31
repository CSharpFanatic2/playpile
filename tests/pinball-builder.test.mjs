import { test } from 'node:test';
import assert from 'node:assert/strict';

test('Starlane builder presets change bumper collision layouts and retain safe defaults', async () => {
  const original = globalThis.localStorage;
  try {
    for (const [id, count, led] of [
      ['classic', 3, 'cyan'],
      ['wide', 4, 'pink'],
      ['cluster', 5, 'gold'],
    ]) {
      globalThis.localStorage = { getItem: () => JSON.stringify({ builder: { bumpers: id, led, theme: 'ice', sign: 'NOVA', decoration: 'orbit' } }) };
      const table = await import('../games/pinball/src/table.js?builder=' + id);
      assert.equal(table.TABLE_CONFIG.bumpers, id);
      assert.equal(table.TABLE_CONFIG.led, led);
      assert.equal(table.TABLE_CONFIG.theme, 'ice');
      assert.equal(table.TABLE_CONFIG.sign, 'NOVA');
      assert.equal(table.BUMPERS.length, count);
      const built = table.buildTable();
      assert.equal(built.circles.filter(c => c.kind === 'bumper').length, count);
    }
  } finally {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  }
});
