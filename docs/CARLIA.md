# Carlia Toccata — TIẾNG ĐÀN MỘNG MƠ

Added in v0.45.0. Uses the player's existing companion rules: one active companion, one point per level beginning at Lv1, five ranks per skill, four equipped active skills and an always-available basic attack. Existing companion progress and XP rules are preserved.

v0.46.4 reduces offensive power for the support role: 11 +1.7/level versus Sativa 15 +2.3/level; active damage bases reduced, support coefficients unchanged. Existing saves recalculate from these definitions.

## Stats

Values are `Lv1 (+per level)`. No equipment or innate damage reduction/lifesteal.

| Stat | Value |
|---|---|
| Strength | 1 (+0) |
| Inner Power | 11 (+1.7) |
| Armor | 6 (+0.8) |
| Magic Resist | 14 (+1.85) |
| Health | 60 (+6.5) |
| Energy | 8 (+0.5) |
| Internal Energy | 1.2 (+0.22) |
| Accuracy | 16 (+0.78) |
| Evasion | 10 (+0.48) |
| Agility | 10 (+0.35) |
| Speed | 6.5m fixed |
| Critical chance / total damage | 5% / 125% fixed |

## Skills

Active damaging skills use exactly 100% current Inner Power at every rank; the basic attack uses 80–100%. Healing and shields use their own coefficients. Descriptions show resolved values with shared effect definitions.

- **Âm Ba:** Action; 4.5m; 0 energy, 0 cooldown. 80–100% Inner Power magic damage.
- **Lv1 Nghịch Âm:** Action; 4.5m/R1.5m; 3 energy, 3-turn cooldown. Base damage 4–7/6–9/8–11/10–13/12–15 + Inner Power. At least one successful hit gives each living ally inside the zone a 2-turn shield, once per cast: 4/6/8/10/12 +20% Inner Power. Carlia must also be in the zone. No Lạc Nhịp.
- **Lv5 Hòa Âm Dũng Khí:** Bonus Action; self/ally 4m; 3 energy, 4-turn cooldown. Dũng Khí gives +10/12.5/15/17.5/20% Strength and Inner Power for 2 turns. Same-name buff refreshes without compounding.
- **Lv10 Khúc Nhạc An Lành:** Action; self/ally 4m; 2 energy, 2-turn cooldown. Healing 4/8/12/16/20 +4/4.5/5/5.5/6% of the recipient’s missing HP; +50% output strictly below 35% HP. No Inner Power coefficient.
- **Lv15 Điệp Khúc Chở Che:** Bonus Action; self/ally 4m; 4 energy, 5-turn cooldown. 2-turn shield: 8/11/14/17/20 +35/40/45/50/55% Inner Power. Removes one oldest currently applied negative effect of any type, including stun/freeze. Refreshing a debuff makes its application newer. Removing action control restores only unspent resources. Removing root/slow preserves distance already spent this turn.
- **Lv20 Đại Hòa Tấu Mộng Mơ:** Action; 4m/R2m; 6 energy, 6-turn cooldown. Enemy base magic damage 8–12/10–14/12–16/14–18/16–20 + Inner Power. Each living ally in zone independently heals 6–10/8–12/10–14/12–16/14–18 +30/32.5/35/37.5/40% Inner Power. Healing works with no enemies/all misses, has no multi-target penalty, and includes Carlia only inside zone.
- **Lv25 Dư Âm Dịu Dàng:** learned passive, +3/6/9/12/15% healing and shield output from Carlia's skills. Applied once; combines with recipient healing modifiers. Does not enhance potions, omnivamp or other casters.

Timed effects use the existing source-end turn clock. Shield duration does not decrement at the end of its application turn. Disease prevents healing but does not prevent shielding.

## Original portrait and authored art

`assets/companion-carlia.webp` is copied byte-for-byte from the user's RAR, with no re-encoding, retouching or generated replacement. SHA-256:

`d383510c928fb942be896461810985ae0accab84ba1a756766db6b69560b9383`

Offline HTML embeds the identical original bytes. Separate generated assets supply seven skill icons and eight combat poses: idle, two strides and cast, front/rear. Musical visual effects are deterministic and do not consume gameplay RNG.

## Validation

`tests/carlia.test.mjs` covers save compatibility, skill ranks, 100% attack coefficients, exact avatar bytes, output amplification, area recipient selection, misses, cleanse order, movement restoration, source-based duration and controlled combat in module/offline builds. Chromium checks cover the gallery, detail page, mobile layout, actor textures and real combat actions. Existing companion, actor, effect and combat regressions are also checked.
