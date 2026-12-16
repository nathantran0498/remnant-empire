# Bruno — ĐẠO CHÍCH KIÊU NGẠO

v0.46.0 adds Bruno using the supplied WebP portrait unchanged, a separate eight-pose combat atlas and seven skill icons. Old saves add him at Lv1 with one point; existing companion XP, builds and party selection remain intact. The test server uses its existing max-level companion rules.

## Stats and progression

Lv1 (+per level): Strength14 (+2.1), Inner Power1 (+0), Armor7 (+1), Magic Resist7 (+1), Health60 (+6.5), Energy6 (+0.4), Internal Energy1.25 (+0.18), Accuracy19 (+0.85), Evasion16 (+0.8), Agility14 (+0.5). Speed6.5m, crit chance5%, total crit damage125% fixed.

- Basic: 85–110% Strength, physical, 1.5m.
- Lv1 Chém Xuyên Sườn: Action, 2 energy, cooldown2; 1.5m; base4–8 increasing3 per rank +100% Strength. After a hit, optionally flank behind the target up to2.5m from Bruno, as explicitly confirmed by the user. Preview landing ring and a stand-still toggle; invalid/blocked landing falls back to attack in place. No normal movement cost.
- Lv5 Canh Bạc Kiêu Ngạo: Bonus Action, 2 energy, cooldown4; target2.5m. For2 turns +4/6/8/10/12 Evasion only against the selected opponent. Dodging that opponent grants2-turn Đắc Ý, +10/15/20/25/30 percentage points crit for the next single-target damaging attack; consumed even on miss, not stacked. Does not force AI aggro.
- Lv10 Cướp Nhịp: Action, 3 energy, cooldown3; 1.5m; base7–11 increasing3 per rank +100% Strength. On hit, roll30/32.5/35/37.5/40% Giải Giới for1 turn. No energy theft. Disarm blocks basic attacks in player UI, AI usability and direct combat resolution; allows other skills, movement/items. Uses source-end duration clock and control-immunity rules.
- Lv15 Dây Móc Đạo Chích: Bonus Action, 3 energy, cooldown4. Strict2.5m range for every use. First collision determines behavior: terrain/ground moves Bruno to a safe landing; enemy hit does physical base3–6 increasing2 per rank +100% Strength, pulls that enemy1m toward Bruno and leaves Bruno in place. Misses do not move either unit. Collision/occupancy and minimum separation can shorten movement. Root blocks terrain lunge without consuming resources; enemy attack remains usable. Control immunity blocks pulling, not damage.
- Lv20 Cú Cướp Ngoạn Mục: Action, 5 energy, cooldown5; 1.5m; base16–22 increasing4 per rank +100% Strength. Target actually pulled by Bruno in his current turn takes +6/9/12/15/18 physical damage; a successful hit restores1m already spent, capped by max movement. Tags are created only after actual displacement, never for blocked/immune pulls.
- Lv25 Kẻ Cắp Cơ Hội grants +2/4/6/8/10/12/14 Evasion. On a dodge, reduce the remaining cooldown of one randomly chosen Bruno active skill on cooldown by 1 turn. The passive enters a 2-turn cooldown only after a successful reduction. The Evasion bonus remains active throughout.

All active damage coefficients stay100% Strength across five ranks. All damage is physical. Four active loadout slots; passive always applied after learning.

## Validation

`tests/bruno.test.mjs` verifies the original portrait hash/embedded bytes, save compatibility, ranks, disarm hit/proc gating and player/AI restrictions, challenge/crit consumption, dodge cooldown caps, ray collisions/range/ally blocking, combo conditions, and actual hook/ground/flank combat in module and standalone builds. Chromium checks cover desktop/mobile, original avatar, actor textures, hook displacement, combo and disarm in both builds. Eight pose frames and seven VFX paths are checked for finite geometry and zero gameplay RNG consumption. Existing companion, actor, effect, combat and test-server regressions pass.

In v0.46.4 all seven skill icons were repainted; the new `skill-brunorevised.webp` asset also invalidates old web caches. Portrait, combat poses and gameplay parameters are unchanged.

In v0.46.5 the complete seven-icon set is replaced again, using Robin and Wrathnar atlases as visual style references: high-contrast diagonal weapon silhouettes, strong blue/gold trails, action crops, masked challenge portrait and evasive boot. Current texture is `skill-brunomoonlit.webp`; the previous texture is removed. Atlas indices/rows and all gameplay definitions stay unchanged.
