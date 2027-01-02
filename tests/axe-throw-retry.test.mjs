import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../games/axe-throw/src/game.js';

const silentFx = {
  sfx() {}, boss() {}, stage() {}, cleared() {}, over() {}, vibrate() {},
};

test('Axe Throw stage retry clears attempt leftovers but preserves run progress', () => {
  const game = new Game({ w: 540, h: 960, cx: 270, cy: 320, axeY: 750 }, silentFx);
  game.newRun('classic');
  game.stageN = 4;
  game.score = 275;
  game.coinsRun = 38;
  game.applesRun = 6;
  game.parts.push({ kind: 'spark' });
  game.texts.push({ txt: '+10' });
  game.debris.push({ kind: 'axe' });
  game.pieces.push({ a0: 0, a1: 1 });
  game.queued = game.time;

  game.loadStage();

  assert.equal(game.stageN, 4);
  assert.equal(game.score, 275);
  assert.equal(game.coinsRun, 38);
  assert.equal(game.applesRun, 6);
  assert.equal(game.parts.length, 0);
  assert.equal(game.texts.length, 0);
  assert.equal(game.debris.length, 0);
  assert.equal(game.pieces.length, 0);
  assert.equal(game.flying.length, 0);
  assert.equal(game.queued, -9);
  assert.equal(game.state, 'play');
  assert.equal(game.thrown, 0);
});
