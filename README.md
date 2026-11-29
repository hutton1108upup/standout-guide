# Stand Out Guide — Verified Update 1 Wiki Index, Trello Mechanics Dataset & Arrow Odds Calculator

[![Live Wiki](https://img.shields.io/badge/Live_Wiki-standoutguide.wiki-f5c451?style=flat-square)](https://standoutguide.wiki/)
[![Arrow Odds Calculator](https://img.shields.io/badge/Interactive_Tool-Arrow_Odds_Calculator-9d7bff?style=flat-square)](https://standoutguide.wiki/stand-rarity#rarity-calculator)
[![PT-BR Guia](https://img.shields.io/badge/Idioma-EN_%2B_PT--BR-3ccf91?style=flat-square)](https://standoutguide.wiki/pt-br)
[![Verified Patch](https://img.shields.io/badge/Verified-Update_1_(Trello_VDzjwDz2)-5ba4cf?style=flat-square)](https://standoutguide.wiki/updates)
[![License: MIT](https://img.shields.io/badge/License-MIT-cccccc?style=flat-square)](./LICENSE)

**Official Live Companion Wiki & Calculators:** **[https://standoutguide.wiki/](https://standoutguide.wiki/)** · **Português (PT-BR):** **[https://standoutguide.wiki/pt-br](https://standoutguide.wiki/pt-br)**

**Stand Out Guide** ([standoutguide.wiki](https://standoutguide.wiki/)) is an independent, card-verified **English and Brazilian Portuguese (`pt-BR`) strategy wiki, searchable Stand database, and interactive probability toolkit** for ***STAND OUT*** — the open-world JoJo-inspired Roblox RPG developed by **Studio Umbra: Europa** (`Place ID 128828638194450`, official developer Trello board `VDzjwDz2`).

This open-source companion repository publishes our structured **Update 1 (`SHINE ON YOU`) mechanics JSON dataset**, **canonical page & search-topic directory**, and a zero-dependency **Node.js CLI calculator** for cumulative Stand Arrow roll math, Hard Raid `200`-Token Boss Chip pity, and Workbench (`#140`) crafting costs.

---

## What This Project Does

1. **Interactive Stand Arrow Odds, Raid Pity & Skin Search Tools ([standoutguide.wiki](https://standoutguide.wiki/))**
   - **[Stand Out Arrow Odds & Rarity Calculator](https://standoutguide.wiki/stand-rarity#rarity-calculator):** Compute exact per-roll and cumulative binomial probabilities (`1 - (1 - p)^N`) across **Mysterious (`~0.5%` Pinnacle)**, **Lucky (`1.5%` Pinnacle, excludes Rare)**, **Bizarre (`4.4%` Pinnacle, excludes Rare & Epic)**, **Part 3 / Part 5 Focus Arrows (`5.0%` featured target)**, and **Opal Rokakaka (`10%` evolution vs. `10%` Stand loss)** — including individual Stand odds across all `55` documented cards.
   - **[Raid Boss Chip & 200-Token Pity Planner](https://standoutguide.wiki/guides/raids):** Plan Hard clear counts for guaranteed `200`-Token `King Crimson` / `Highway Star` chips alongside cumulative `1%` direct Boss Chip drop odds and `77 Rings` `Pluck` / `Vampire Cloak` farming.
   - **[Instant Trello Card Index](https://standoutguide.wiki/trello) & [108 Alt Stand Colors Search](https://standoutguide.wiki/guides/skins):** Filter official Trello card numbers, `55` Stand movesets, and all `38` Stand skin sets (`Alt 1`, `Alt 2`, `Alt 3`) in real time.
2. **Card-Attributed Update 1 Databases (EN + `pt-BR`)**
   - Every mechanic separates **official Trello card numbers (`#1`–`#779`)** from attributed community PvP/Raid evaluations and clearly labels untested boundaries: **55 documented Stands** (`45` active Arrow Stands + `4` Quest/Evolution/AU + `2` Exclusive + `4` Reworking), **Phone → Gifts promo codes**, **O'ahu NPC & Huber fast-travel maps**, **Chapters 1–48 storyline**, **Ranked Mode `[Beta]` (`1,850` ELO `Dolly Dagger`)**, **Vampire (`Stone Mask`)**, and **Hamon (`Lisa Lisa`)**.
3. **Open JSON Datasets & CLI Reference (`./data` & `./scripts`)**
   - MIT-licensed structured JSON files for community theorycrafters, Discord bot builders, and AI search/RAG assistants (paired with [`https://standoutguide.wiki/llms.txt`](https://standoutguide.wiki/llms.txt)).

---

## Key Pages & Live Wiki Directory

### 1. Core English Hubs, Calculators & Progression Guides
| Page | Canonical URL | What It Covers |
| :--- | :--- | :--- |
| **Homepage & Tool Launchpad** | [standoutguide.wiki/](https://standoutguide.wiki/) | Verified Update 1 overview, active code bar, and direct shortcuts to core calculators & databases |
| **Arrow Odds & Rarity Calculator** | [/stand-rarity](https://standoutguide.wiki/stand-rarity) | Interactive cumulative roll calculator for Mysterious, Lucky, Bizarre, Part 3/5 Focus Arrows & Opal Roka |
| **Active Promo Codes Tracker** | [/codes](https://standoutguide.wiki/codes) | Working Nov 26 Thanksgiving codes (`REAL200KLIKES`, `THANKFULFORSTANDOUT`), Phone → Gifts walkthrough & 250K tracker |
| **Thanksgiving `Turkey Tendency` Event** | [/guides/thanksgiving-event](https://standoutguide.wiki/guides/thanksgiving-event) | `Over Heaven Turkey (#293)` random Pinnacle Stand Chip, `Turkey Mount (#297)` taming & `+100%` Jump `Turkey Wings (#294)` |
| **Interactive O'ahu Map (`20` Zones)** | [/map](https://standoutguide.wiki/map) | Filterable O'ahu locations, `50`-Coin Huber stops, Gang Base plots (`#363`), Metal Detector beaches & world events |
| **Materials & Workbench Calculator** | [/guides/materials](https://standoutguide.wiki/guides/materials) | Interactive Workbench (`#140`) deficit calculator plus Wood, Steel, Arrow Parts ("Arrow Shards") & Metal Detector routes |
| **Gangs, Factions & Base Plots** | [/guides/gangs](https://standoutguide.wiki/guides/gangs) | `25,000`-Coin Gang creation, all Gang Base plot locations (`#363`), `3x` Roka rooms, Fruit Co./Vampire & `Table Turkey` |
| **Rokakaka & Stand Reset Guide** | [/guides/rokakaka](https://standoutguide.wiki/guides/rokakaka) | `Emerald Roka (#367)` Stand reset, `Sapphire Roka (#385)` Sub-Ability wipe, `Opal Roka (#376)` & `Atomflux Juice` mixing |
| **Trading Rules & Item Value Tool** | [/guides/trading](https://standoutguide.wiki/guides/trading) | Interactive Raid-Token trade calculator, account-bound item rules, Stand Chip warnings & Yo-Yo Ma fake arrow scams |
| **Part 9 Stands & Mysterious Rock** | [/guides/part-9](https://standoutguide.wiki/guides/part-9) | `15 Arrow Parts` Mysterious Rock (`#13`) equal-odds pool (`November Rain`, `The Hustle`, `Glory Days`) & scaling |
| **PvP, Raid & Solo Tier List** | [/best-stand](https://standoutguide.wiki/best-stand) | Filterable S-to-C Stand rankings updated for Update 1 (`Crazy Diamond`, buffed `King Crimson`, `SPTW`) |
| **Official Trello Card Index** | [/trello](https://standoutguide.wiki/trello) | Instant search across Studio Umbra: Europa Trello board `VDzjwDz2` cards, pools, and mechanics |
| **All 55 Stands Directory** | [/stands](https://standoutguide.wiki/stands) | Searchable roster across Pinnacle, Mythical, Legendary, Epic, Rare, Evolution, Exclusive & Reworking |
| **All 108 Skins (`Alt Colors`)** | [/guides/skins](https://standoutguide.wiki/guides/skins) | Searchable 38-Stand `Alt 1 / 2 / 3` cosmetic palette table & revamped Update 1 Phone app quest rules |
| **Ranked Mode `[Beta]` Guide** | [/guides/ranked-mode](https://standoutguide.wiki/guides/ranked-mode) | Level 60 Main Menu entry (`#267`), 1v1 matchup counters & `1,850` ELO Exclusive `Dolly Dagger (#265)` |
| **Raids & 200-Token Pity Guide** | [/guides/raids](https://standoutguide.wiki/guides/raids) | Interactive Token calculator plus Train, Highway Star & `77 Rings` (`Pluck` parts + `Vampire Cloak`) |
| **Side Quests & Free Stands** | [/guides/quests](https://standoutguide.wiki/guides/quests) | `Hermit Purple`, `Jojosapiens`, `Museum Errands` (`9,000 Coins + Lucky Arrow`) & `Clean Business` |
| **O'ahu Map & NPC Locations** | [/guides/npc-locations](https://standoutguide.wiki/guides/npc-locations) | D'Arby at the Docks, Lisa Lisa on the Volcano, Big Chop's Workbench, Museum & Huber stops |
| **D'Arby Stand Storage Slots** | [/guides/stand-storage](https://standoutguide.wiki/guides/stand-storage) | Unlocking **2 free Stand Storage slots** (Go Fish! + Update 1 free slot) & Stand Chip withdrawal changes |
| **Stand Arrows & Focus Pools** | [/guides/arrows](https://standoutguide.wiki/guides/arrows) | Crafting recipes (`3 Parts + 2 Steel + 1 Wood`), Part 3/Part 5 focus pools & F2P arrow farming |
| **Vampire (`Stone Mask`) Guide** | [/guides/vampire](https://standoutguide.wiki/guides/vampire) | `40` Raid Tokens / DIO boss Stone Mask, `Vampire Cloak` sunlight shield & Update 1 breath-drain counter |
| **Hamon (`Lisa Lisa`) Guide** | [/guides/hamon](https://standoutguide.wiki/guides/hamon) | `10,000` Coins Volcano unlock & Jonathan, Caesar, and Zeppeli (`150 Ability` cap) paths compared |
| **PC Controls & Shift Lock** | [/guides/controls](https://standoutguide.wiki/guides/controls) | `Left Alt` camera/shift lock, `F` Perfect Block, `P` Pose EX, `J` Phone & `WASD/Space/H` car keys |
| **Opal Roka & Evolution Math** | [/guides/evolution](https://standoutguide.wiki/guides/evolution) | `10%` evolve vs. `10%` Stand-loss decision guide for `Star Platinum: The World` & `TWAU` |
| **Story Chapters 1–48 Guide** | [/guides/progression](https://standoutguide.wiki/guides/progression) | Beach tutorial, Iko Iko Phone unlock, Rohan's Villa stealth puzzle & full post-story arrow pool |
| **Beginner F2P Starter Route** | [/beginner-guide](https://standoutguide.wiki/beginner-guide) | First 30 minutes progression checklist without wasting Lucky/Bizarre Arrows or losing your Stand |
| **Update 1 Patch Notes** | [/updates](https://standoutguide.wiki/updates) | Full `SHINE ON YOU` (`#266`) changelog: 6 new Stands, Ranked Beta, combat buffs/nerfs & 2nd free slot |

### 2. Featured Stand Profiles (Movesets, Scaling & Keep/Reroll Verdicts)
- **Pinnacle & Evolution:** [Crazy Diamond (`#14`)](https://standoutguide.wiki/stands/crazy-diamond) · [King Crimson (`#344`)](https://standoutguide.wiki/stands/king-crimson) · [Star Platinum: The World (`#462`)](https://standoutguide.wiki/stands/star-platinum-the-world) · [The World (`#3`)](https://standoutguide.wiki/stands/the-world) · [Star Platinum (`#2`)](https://standoutguide.wiki/stands/star-platinum)
- **Mythical, Legendary & Quest Utility:** [Hermit Purple (`#26`)](https://standoutguide.wiki/stands/hermit-purple) · [Heaven's Door (`#27`)](https://standoutguide.wiki/stands/heavens-door) · [November Rain (`#704`)](https://standoutguide.wiki/stands/november-rain) · [Silver Chariot (`#4`)](https://standoutguide.wiki/stands/silver-chariot) · [Kraft Work (`#500`)](https://standoutguide.wiki/stands/kraft-work) · [Harvest (`#12`)](https://standoutguide.wiki/stands/harvest) · [Yo-Yo Ma (`#685`)](https://standoutguide.wiki/stands/yo-yo-ma)

### 3. Português Brasileiro (`pt-BR`) Core Guides
- **Centrais em Português:** [Início e Guia PT-BR](https://standoutguide.wiki/pt-br) · [Calculadora de Raridade e Chances](https://standoutguide.wiki/pt-br/raridade) · [Códigos de Stand Out](https://standoutguide.wiki/pt-br/codigos) · [Como Pegar Madeira, Steel e Arrow Parts](https://standoutguide.wiki/pt-br/materiais) · [Tier List — Melhores Stands](https://standoutguide.wiki/pt-br/melhores-stands) · [Lista de Todos os Stands](https://standoutguide.wiki/pt-br/stands) · [Trello Oficial em Português](https://standoutguide.wiki/pt-br/trello) · [Guia de Missões](https://standoutguide.wiki/pt-br/missoes) · [Armazenamento no D'Arby](https://standoutguide.wiki/pt-br/armazenamento) · [Guia de Flechas](https://standoutguide.wiki/pt-br/flechas) · [Mapa e Locais de NPCs](https://standoutguide.wiki/pt-br/locais-npcs) · [Modo História (Cap. 1–48)](https://standoutguide.wiki/pt-br/historia) · [Guia para Iniciantes](https://standoutguide.wiki/pt-br/iniciante)

---

## Keywords, Search Topics & Verified Quick Answers

This reference table maps the primary *STAND OUT* English and Brazilian Portuguese search queries to verified Update 1 & Thanksgiving (`VDzjwDz2`) answers and canonical guides:

| Keyword / Search Topic | Verified Update 1 & Nov 26 Quick Answer | Canonical Guide |
| :--- | :--- | :--- |
| **`stand out wiki` / `stand out` / `stand out roblox guide`** | Independent EN + PT-BR companion wiki covering all `55` Stands, arrow calculators, maps & Update 1 mechanics | [standoutguide.wiki](https://standoutguide.wiki/) |
| **`stand out odds` / `stand out stand chances` / `stand out rarity`** | Pinnacle rates: `~0.5%` Mysterious (`#98`), `1.5%` Lucky (`#495`), `4.4%` Bizarre (`#494`); `4` Pinnacles split the tier (`1.1%` each on Bizarre) | [/stand-rarity](https://standoutguide.wiki/stand-rarity) |
| **`stand out codes` / `codes in stand out` / `how to redeem codes`** | Active Nov 26 Thanksgiving codes: `REAL200KLIKES` (`2 Bizarre Arrows + 4,000 Dalas`) & `THANKFULFORSTANDOUT` (`3 Arrows + 1h 2x EXP`) | [/codes](https://standoutguide.wiki/codes) |
| **`stand out thanksgiving event` / `over heaven turkey` / `turkey mount`** | `Over Heaven Turkey (#293)` drops a random **Pinnacle Stand Chip**; feed `Turkey Dinner (#295)` to a full-HP turkey to ride a gliding mount | [/guides/thanksgiving-event](https://standoutguide.wiki/guides/thanksgiving-event) |
| **`stand out map` / `roblox stand out map` / `oahu locations`** | Interactive filter across all `20` O'ahu landmarks, `50`-Coin Huber teleports, Gang Base plots (`#363`), and coastal resource loops | [/map](https://standoutguide.wiki/map) |
| **`stand out gang base locations` / `how to make a gang stand out`** | Pay `25,000 Coins` in Phone `Gangs` app (`#771`), choose `Fruit Co.`, `Vampire`, or `Passione`, and claim plots **Near the Docks** or **Near Diamotch (`#363`)** | [/guides/gangs](https://standoutguide.wiki/guides/gangs) |
| **`how to reset stand in standout` / `emerald roka` / `get rid of stand`** | Regular Rokas do **not** wipe Stands—eat an **`Emerald Roka (#367)`** to remove your Stand, or **`Sapphire Roka (#385)`** to remove Hamon/Vampire | [/guides/rokakaka](https://standoutguide.wiki/guides/rokakaka) |
| **`how to trade in stand out` / `can you trade in stand out`** | No direct Stand Trade UI exists; code/story rewards are account-bound (`26/10`), and Yo-Yo Ma (`#502`) spits fake acid "Over Heaven Arrows" | [/guides/trading](https://standoutguide.wiki/guides/trading) |
| **`how to get arrow shards` / `wood and steel stand out` / `workbench`** | Farm `6 Arrow Parts` from SWAT vans, `7` from Museum Errands, knock down trees for Wood, and craft at Big Chop's Workbench (`#140`) | [/guides/materials](https://standoutguide.wiki/guides/materials) |
| **`mysterious rock stand out` / `stand out part 9 stands`** | Craft `Mysterious Rock (#13)` with **`15 Arrow Parts`** at Big Chop's Workbench to awaken active Part 9 Stands (`November Rain`, `The Hustle`, `Glory Days`) at equal odds | [/guides/part-9](https://standoutguide.wiki/guides/part-9) |
| **`stand out tier list` / `best stand in stand out`** | Top Update 1 picks: `Crazy Diamond`, buffed `King Crimson`, `SPTW`, `The World`, `TWAU`, buffed `Heaven's Door` & `Magician's Red` (raids) | [/best-stand](https://standoutguide.wiki/best-stand) |
| **`stand out trello` / `roblox stand out trello`** | Official Studio Umbra: Europa board `VDzjwDz2` direct link + searchable card ID (`#1`–`#790`), Stand pool, and seasonal Turkey index | [/trello](https://standoutguide.wiki/trello) |
| **`stand out stands list` / `all stands in stand out`** | `55` documented Stands (`45` active Arrow + `4` Evo/Quest + `2` Exclusive + `4` Reworking removed from rolls) | [/stands](https://standoutguide.wiki/stands) |
| **`what rarity is silver chariot` / `silver chariot requiem`** | `Silver Chariot (#4)` is **Legendary** (`~1.15%` Mysterious, `3.40%` Lucky, `5.79%` Bizarre); **Silver Chariot Requiem (SCR)** is not in the current build | [/stands/silver-chariot](https://standoutguide.wiki/stands/silver-chariot) |
| **`stand out skins` / `stand out alt colors`** | `108` free `Alt Stand Colors` across `38` Stand sets unlocked via per-Stand usage quests inside the Phone app (`#328`) | [/guides/skins](https://standoutguide.wiki/guides/skins) |
| **`stand out ranked mode` / `dolly dagger stand out`** | Enter Ranked `[Beta]` (`#267`) from Main Menu at **Level 60**; hit **1,850 ELO** to unlock Exclusive `Dolly Dagger (#265)` | [/guides/ranked-mode](https://standoutguide.wiki/guides/ranked-mode) |
| **`hermit purple quest stand out` / `museum errands` / `atomflux juice`** | Clear *Obtain Hermit Purple!*; sign *Museum Errands (`#7`)* for `9,000 Coins + Lucky Arrow`; mix Big Chop's `Atomflux Juice (#257)` for `Shrinking` | [/guides/quests](https://standoutguide.wiki/guides/quests) |
| **`stand out raids` / `77 rings raid stand out`** | Hard raids drop Boss Chips at `1%` or `200` Raid Tokens pity; `77 Rings (#199)` drops `Pluck` sword parts & `Vampire Cloak (#688)` | [/guides/raids](https://standoutguide.wiki/guides/raids) |
| **`stand out stand storage` / `d'arby location`** | Beat D'Arby at Go Fish! on the Docks (`#354`) + Update 1 bonus for **2 free Stand Storage slots**; manual Chip withdrawal was removed | [/guides/stand-storage](https://standoutguide.wiki/guides/stand-storage) |
| **`stand out bizarre arrow` / `lucky arrow stand out`** | Craft `Mysterious Arrow` (`3 Arrow Parts + 2 Steel + 1 Wood`); `3` Mysterious = `Lucky`, `9` Mysterious = `Bizarre` at Workbench `#140` | [/guides/arrows](https://standoutguide.wiki/guides/arrows) |
| **`stand out vampire` / `stone mask stand out`** | Buy `Stone Mask` (`40` Raid Tokens) or farm Night Boss `DIO (#303)`; `Vampire Cloak` shields sunlight up to `25%` max HP damage | [/guides/vampire](https://standoutguide.wiki/guides/vampire) |
| **`stand out hamon` / `zeppeli hamon stand out`** | Pay Lisa Lisa `10,000 Coins` on the Volcano; `Zeppeli Hamon (#472)` adds `+30%` Stand damage vs. Vampires and scales to `150 Ability` | [/guides/hamon](https://standoutguide.wiki/guides/hamon) |
| **`how to shift lock in stand out` / `how to equip emotes`** | Press **`Left Alt`** for camera/shift lock, **`J`** for Phone, buy Emotes (`500 Coins #647`) and press **`L`** for the Emote Wheel | [/guides/controls](https://standoutguide.wiki/guides/controls) |
| **`como pegar madeira no stand out` / `codigos de stand out`** | Guia de Madeira, Steel e Workbench ([/pt-br/materiais](https://standoutguide.wiki/pt-br/materiais)), chances ([/pt-br/raridade](https://standoutguide.wiki/pt-br/raridade)) e códigos ([/pt-br/codigos](https://standoutguide.wiki/pt-br/codigos)) | [/pt-br](https://standoutguide.wiki/pt-br) |

---

## Repository Structure & CLI Calculator

```text
standout-guide/
├── data/
│   ├── standout-update1-mechanics.json   # Verified Update 1 odds, 55-Stand pools, Workbench #140 recipes & breakpoints
│   └── pages-and-keywords.json           # Canonical EN + PT-BR URL & search-topic mapping index
├── scripts/
│   └── arrow-and-craft-calc.mjs          # Zero-dependency CLI calculator (Node.js >= 18)
├── package.json
├── LICENSE                               # MIT License
└── README.md
```

Run the standalone CLI calculator locally with Node.js `18+` (zero `npm install` needed):

```bash
# Default summary: 25 Bizarre Arrow rolls + 20 Hard Raid clears + Workbench #140 costs
node scripts/arrow-and-craft-calc.mjs

# Calculate specific Stand cumulative odds (e.g., Crazy Diamond across 40 Lucky Arrows)
node scripts/arrow-and-craft-calc.mjs --arrow lucky --rolls 40 --stand "Crazy Diamond"

# Check Part 5 Focus Arrow odds for King Crimson + 15 Hard Raid clears
node scripts/arrow-and-craft-calc.mjs --arrow part5 --rolls 20 --raids 15 --tpr 12
```

---

## Disclaimer & Attribution

- **Stand Out Guide** ([standoutguide.wiki](https://standoutguide.wiki/)) is an unofficial, fan-maintained companion wiki, probability calculator suite, and open reference dataset.
- Not affiliated with, endorsed, or sponsored by **Studio Umbra: Europa** or **Roblox Corporation**. *STAND OUT* and all in-game assets/trademarks belong to **Studio Umbra: Europa** ([Play STAND OUT on Roblox](https://www.roblox.com/games/128828638194450/STAND-OUT)).
- Code and structured JSON datasets in this repository are released under the [MIT License](./LICENSE).
