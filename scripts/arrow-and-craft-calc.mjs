#!/usr/bin/env node
/**
 * Stand Out (Roblox) — Standalone Update 1 Arrow Odds, Raid Pity & Workbench CLI Calculator
 * Companion open-source utility for https://standoutguide.wiki/
 * Zero external dependencies · Requires Node.js >= 18
 */

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const mechanics = JSON.parse(
  readFileSync(join(__dirname, '..', 'data', 'standout-update1-mechanics.json'), 'utf8')
);

const STAND_TIER_MAP = {
  'star platinum': 'pinnacle',
  'the world': 'pinnacle',
  'king crimson': 'pinnacle',
  'crazy diamond': 'pinnacle',
  'november rain': 'mythical',
  "heaven's door": 'mythical',
  'heavens door': 'mythical',
  'big mouth strikes again': 'mythical',
  'cinderella': 'mythical',
  'under world': 'mythical',
  'the hand': 'mythical',
  'mandom': 'legendary',
  'silver chariot': 'legendary',
  "magician's red": 'legendary',
  'magicians red': 'legendary',
  'highway star': 'legendary',
  'catch the rainbow': 'legendary',
  'kraft work': 'epic',
  'harvest': 'epic',
  'emperor': 'epic',
  'yo-yo ma': 'rare',
  'rolling stones': 'epic'
};

function parseArgs(argv) {
  const out = { arrow: 'bizarre', rolls: 25, stand: '', raids: 20, tpr: 12 };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--arrow' && argv[i + 1]) out.arrow = argv[++i].toLowerCase();
    else if (a === '--rolls' && argv[i + 1]) out.rolls = Math.max(1, Number(argv[++i]) || 25);
    else if (a === '--stand' && argv[i + 1]) out.stand = argv[++i];
    else if (a === '--raids' && argv[i + 1]) out.raids = Math.max(1, Number(argv[++i]) || 20);
    else if (a === '--tpr' && argv[i + 1]) out.tpr = Math.max(1, Number(argv[++i]) || 12);
  }
  return out;
}

function rollsForConfidence(singleProb, confidence) {
  if (singleProb <= 0) return Infinity;
  if (singleProb >= 1) return 1;
  return Math.ceil(Math.log(1 - confidence) / Math.log(1 - singleProb));
}

function formatPct(p) {
  return `${(p * 100).toFixed(2)}%`;
}

const args = parseArgs(process.argv);
const arrowKeyMap = {
  mysterious: 'mysterious_arrow',
  lucky: 'lucky_arrow',
  bizarre: 'bizarre_arrow',
  part3: 'part_3_arrow',
  part5: 'part_5_arrow'
};

const poolCounts = mechanics.roster_summary.pool_counts;
const selectedKey = arrowKeyMap[args.arrow] || 'bizarre_arrow';
const arrowObj = mechanics.awakening_odds[selectedKey];

console.log('======================================================================');
console.log(' STAND OUT (Update 1) — Arrow Probability, Workbench & Raid Calculator');
console.log(' Live Interactive Web Tools: https://standoutguide.wiki/stand-rarity');
console.log('======================================================================\n');

if (arrowObj.rates_pct) {
  console.log(`[1] ${arrowObj.label} (${arrowObj.card}) — ${args.rolls} Roll(s) Cumulative Odds:`);
  for (const [tier, pct] of Object.entries(arrowObj.rates_pct)) {
    if (pct <= 0) {
      console.log(`  - ${tier.padEnd(10)}: Excluded (0.00%)`);
      continue;
    }
    const pTier = pct / 100;
    const cumTier = 1 - Math.pow(1 - pTier, args.rolls);
    const countInTier = poolCounts[tier] || 1;
    const pSingle = pTier / countInTier;
    const cumSingle = 1 - Math.pow(1 - pSingle, args.rolls);
    console.log(
      `  - ${tier.toUpperCase().padEnd(10)}: ${pct.toFixed(1).padStart(4)}% / roll | >=1 in ${args.rolls}: ${formatPct(cumTier).padStart(6)} | Specific Stand (1/${countInTier}): ${formatPct(pSingle)} / roll (${formatPct(cumSingle)} in ${args.rolls})`
    );
  }
} else if (arrowObj.featured_target_pct) {
  const p = arrowObj.featured_target_pct / 100;
  const cum = 1 - Math.pow(1 - p, args.rolls);
  console.log(`[1] ${arrowObj.label} (${arrowObj.card}) — Featured Target (${arrowObj.featured_targets.join(' / ')}):`);
  console.log(`  - Per-roll: ${formatPct(p)} | >=1 in ${args.rolls} rolls: ${formatPct(cum)} | 50%/90% confidence: ${rollsForConfidence(p, 0.5)} / ${rollsForConfidence(p, 0.9)} rolls`);
}

if (args.stand) {
  const norm = args.stand.trim().toLowerCase();
  const tier = STAND_TIER_MAP[norm];
  console.log(`\n[2] Target Stand Lookup: "${args.stand}"`);
  if (tier && arrowObj.rates_pct) {
    const tierPct = arrowObj.rates_pct[tier] || 0;
    const n = poolCounts[tier] || 1;
    const p = tierPct / 100 / n;
    const cum = 1 - Math.pow(1 - p, args.rolls);
    console.log(`  - Pool: ${tier.toUpperCase()} (${n} active Stands in pool)`);
    console.log(`  - Single ${arrowObj.label} chance: ${formatPct(p)}`);
    console.log(`  - Cumulative chance in ${args.rolls} rolls: ${formatPct(cum)}`);
    if (p > 0) {
      console.log(
        `  - Rolls needed -> 50%: ${rollsForConfidence(p, 0.5)} | 75%: ${rollsForConfidence(p, 0.75)} | 90%: ${rollsForConfidence(p, 0.9)}`
      );
    }
  } else {
    console.log('  - Note: Check full 55-Stand directory at https://standoutguide.wiki/stands');
  }
}

const totalTokens = args.raids * args.tpr;
const chipProb = 1 - Math.pow(0.99, args.raids);
const runsFor200 = Math.ceil(200 / args.tpr);
console.log(`\n[3] Hard Raid Boss Chip & 200-Token Pity (${args.raids} clears @ ${args.tpr} Tokens/run):`);
console.log(`  - Total Raid Tokens earned : ${totalTokens} / 200 (${totalTokens >= 200 ? 'Pity reached!' : `${runsFor200 - args.raids} more run(s) to 200-Token guarantee`})`);
console.log(`  - Cumulative 1% Chip drop  : ${formatPct(chipProb)}`);

console.log('\n[4] Verified Workbench (#140) Arrow Crafting Material Cost:');
console.log('  - 1x Mysterious Arrow (#98) :  3 Arrow Parts +  2 Steel Ingots + 1 Wood');
console.log('  - 1x Lucky Arrow (#495)     :  9 Arrow Parts +  6 Steel Ingots + 3 Wood (3 Mysterious)');
console.log('  - 1x Bizarre Arrow (#494)   : 27 Arrow Parts + 18 Steel Ingots + 9 Wood (9 Mysterious)');
console.log('  - 1x Part 3 / Part 5 Arrow  : 15 Arrow Parts +  2 Steel Ingots + 1 Wood');
