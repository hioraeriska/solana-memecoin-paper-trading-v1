// $2 Sprint: 6-Hour Solana Memecoin Paper-Trading Bot.
// Entry point for agent-fun/replay/v2: the grader runs `node /bot/main.ts`.
// The strategy lives in strategy.ts; the protocol in the vendored SDK shim
// (vendor/makefun-bot.ts, the kit's sdk/ts file, copied verbatim).
//
// How it works: on hello the bot learns its capital, caps and fees. On every
// batch (one slot of pump.fun bonding-curve events) the strategy reads the tape,
// decides its orders for that slot, and the shim sends exactly one reply. Orders
// fill two slots later. Everything is deterministic: no clock, no randomness,
// no network, no environment reads.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onHello: () => {
    // Nothing to set up: the strategy starts cold and learns from the batches.
  },
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
