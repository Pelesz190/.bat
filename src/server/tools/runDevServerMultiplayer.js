#!/usr/bin/env node
/**
 * Dev server, but bound for two-client testing.
 *
 * Same ts-node hot-reload flow as runDevServer.js — the TypeScript sources run
 * directly, so `npm run build` is NOT needed for server changes to take effect.
 *
 * The only difference is MULTIPLAYER_MODE, which makes the server bind 0.0.0.0
 * instead of 127.0.0.1 so a second client can connect for party / late-joiner
 * testing. Everything else keeps the dev defaults on purpose: applyDevServerEnv
 * still forces the Mongo/sponsor integrations off, so this never talks to a
 * production database. MULTIPLAYER_MODE is set *after* applyDevServerEnv precisely
 * because that function is guaranteed (and tested) to pin it to 'false' — this is a
 * deliberate, explicitly-named opt-in rather than a weakening of that guarantee.
 *
 * Dungeon scope diagnostics default on here, since that is what you want when
 * checking whether two party members share one dungeon instance. Set
 * DUNGEON_SCOPE_DIAG=0 to silence the per-entry dump; the [PartyScope][SPLIT],
 * [TransferAnchor] and [ServerAuthority] warnings are always on.
 */
const { applyDevServerEnv } = require('./runDevServer');

require('../scripts/cleanup-dev-instance');
applyDevServerEnv();

process.env.MULTIPLAYER_MODE = 'true';
if (process.env.DUNGEON_SCOPE_DIAG === undefined) {
    process.env.DUNGEON_SCOPE_DIAG = '1';
}

console.log('[DevServer] multiplayer mode: binding 0.0.0.0 for two-client testing (local data, Mongo disabled)');

require('ts-node/register');
require('../main.ts');
