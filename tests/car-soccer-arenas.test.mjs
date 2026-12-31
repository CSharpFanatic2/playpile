import { test } from 'node:test';
import assert from 'node:assert/strict';

test('Turbo Goal stadium profiles keep distinct playable geometry', async () => {
  const original = globalThis.localStorage;
  try {
    for (const [id, basin, goalY] of [
      ['classic', 330, 400],
      ['wide', 500, 320],
      ['steep', 190, 530],
    ]) {
      globalThis.localStorage = { getItem: () => JSON.stringify({ arena: id }) };
      const arena = await import('../games/car-soccer/src/arena.js?profile=' + id);
      assert.equal(arena.ARENA_ID, id);
      assert.equal(arena.BASIN, basin);
      assert.equal(arena.GY, goalY);
      assert.equal(arena.floorY(0), 0);
      assert.ok(arena.floorY(basin + 100) > 0, id + ' should rise into its ramp');
      assert.equal(arena.floorY(arena.W / 2), goalY);
      assert.ok(arena.sdf(0, 100) > 0, id + ' should retain open space above the basin');
    }
  } finally {
    if (original === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = original;
  }
});
