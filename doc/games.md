# Games Reference

Data for all supported lottery games, sourced from Caixa Econômica Federal official rules.

## Supported games

| ID | Name | Pool | Pick range | Draws | Base price |
|---|---|---|---|---|---|
| `mega-sena` | Mega-Sena | 1–60 | 6–15 | 1 | R$ 5,50 |
| `lotofacil` | Lotofácil | 1–25 | 15–20 | 1 | R$ 3,00 |
| `quina` | Quina | 1–80 | 5–15 | 1 | R$ 2,20 |
| `dupla-sena` | Dupla Sena | 1–50 | 6–15 | 2 | R$ 2,50 |
| `lotomania` | Lotomania | 0–99 | 50 (fixed) | 1 | R$ 3,00 |

---

## Game domain model

```ts
interface Game {
  id: string;              // URL slug
  name: string;
  description: string;     // Used in SEO meta description
  tagline: string;         // Short card label
  color: string;           // Primary hex (official Caixa color)
  onColor: string;         // Text color on `color` background
  poolMin: number;         // Inclusive lower bound of the draw pool
  poolMax: number;         // Inclusive upper bound of the draw pool
  pickMin: number;         // Minimum numbers per draw (standard bet)
  pickMax: number;         // Maximum numbers per draw (desdobramento limit)
                           // Equal to pickMin for fixed-count games (Lotomania)
  drawCount: number;       // 1 for all games except Dupla Sena (2)
  pricePerBetCents: number; // Price for pickMin numbers (base bet)
  drawDays: string[];
  jackpotText: string;
  oddsText: string;
  icon: string;            // Emoji
}
```

---

## Number generation

Numbers are generated using a **partial Fisher-Yates shuffle** on a virtual pool
`[poolMin … poolMax]`. Only `pickedCount` elements are swapped, making it O(pickedCount)
time and space. Results are sorted ascending before being stored in the ticket.

See `modules/games/domain/game-rules.ts → generateNumbers`.

## Generation strategies

The `generateTicket(game, pickedCount, strategy)` use case supports two strategies:

### `'random'` (default)
Pure uniform random via partial Fisher-Yates. No post-processing.

### `'balanced'`
Generates random candidates and re-rolls (up to 50 attempts) until the result satisfies
three statistically-grounded constraints. **Does not predict future draws.**

| Constraint | Rule | Basis |
|---|---|---|
| Sum range | Sum must be within ±1.28σ of the expected mean | Hypergeometric distribution of draw sums |
| Odd/even | 30–70% of picked numbers must be odd | Binomial distribution over pool parity |
| Range spread | At least 1 number from each third of the pool | Rare for real draws to cluster in one region |

Range spread is skipped when `pickedCount / poolSize ≥ 0.3` (e.g. Lotofácil 15/25 = 60%,
Lotomania 50/100 = 50%) because spread is nearly guaranteed by volume.

The constraints are computed dynamically from `getBalanceConstraints(game, pickedCount)` in
`modules/games/domain/balance-rules.ts`, so they scale correctly for desdobramento.

**What is intentionally excluded**: hot/cold number weighting, "due" numbers, avoiding last
draw's numbers — all of these are Gambler's Fallacy and provide no mathematical benefit.

## Desdobramento (expanded bets)

Players can select more than `pickMin` numbers per bet. This creates C(pickedCount, pickMin)
implicit bets — for example, choosing 7 numbers in Mega-Sena produces C(7,6) = 7 bets at
R$ 5,50 each = R$ 38,50.

The `calculateBetCount(game, pickedCount)` and `calculatePrice(game, pickedCount)` helpers in
`modules/games/domain/game-rules.ts` perform this calculation.

`GameGenerator` shows the bet count and total price live as the user moves the stepper.
Lotomania is excluded from the stepper because its pick count is fixed at 50.

## Dupla Sena specifics

Dupla Sena has `drawCount: 2`. The `generateTicket` use case calls `generateNumbers` twice
independently, producing `ticket.draws` with two separate arrays. `TicketDisplay` renders
them as "1º Sorteio" and "2º Sorteio".

---

## Official colours (hex)

| Game | Hex |
|---|---|
| Mega-Sena | `#009b3a` |
| Lotofácil | `#930089` |
| Quina | `#260085` |
| Dupla Sena | `#e8000d` |
| Lotomania | `#f47920` |
