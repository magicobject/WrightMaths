# KS2 book: design (draft 1, 30 Nov 2026)

Plan: [ks2-plan.md](ks2-plan.md). Missions: [ks2-syllabus.md](ks2-syllabus.md).

## Characters (original; Greg approved Claude's choice for now)
- **Pip** — a small round robot, the guide. Explains Key ideas, says "Give me a clue" lines. Calm, kind.
- **Dot** — a curious hedgehog who makes the common mistakes in Spot the mistake ("Dot added the bottom numbers. Can you help?"). Never mocked; Dot always learns.
- **Duck** — the rubber duck from the GCSE book, for "Explain it to the Duck".
- **Captain Count** — a cheerful explorer on the mission map; appears in hooks and stickers.

All drawn as simple inline SVG (no images from elsewhere), each with a `title`; decorative copies `aria-hidden`.

## Colours: one per year, computed against WCAG AA
Body ink `#1d1b2e` on paper `#ffffff`: 16.82:1. Dark mode ink `#f4f2ff` on `#15131f`: 16.59:1.

| Year | accent (light) | tint (light) | accent on white | ink on tint | accent on tint | accent (dark) | tint (dark) | accent on dark bg | dark ink on dark tint | dark accent on dark tint |
|---|---|---|---|---|---|---|---|---|---|---|
| Y3 orange | `#a3400a` | `#ffe3cc` | 6.37 | 13.71 | 5.19 | `#ff9a5c` | `#3a2010` | 8.76 | 13.62 | 7.19 |
| Y4 green | `#1f7a3a` | `#d6f5df` | 5.38 | 14.41 | 4.61 | `#5fd68a` | `#11301c` | 10.02 | 12.98 | 7.84 |
| Y5 blue | `#1a5fb4` | `#d8e8ff` | 6.29 | 13.54 | 5.06 | `#7fb4ff` | `#0f2440` | 8.63 | 14.10 | 7.33 |
| Y6 purple | `#7a2db3` | `#efdfff` | 7.36 | 13.35 | 5.84 | `#c79bff` | `#2a1640` | 8.35 | 14.75 | 7.43 |

All pairings clear 4.5:1 (normal text). Strands are shown by **icon and label**, never colour alone. Any new pairing is computed and added here before use.

## Mission page (top to bottom)
1. Hook with Captain Count, one tap-to-try question.
2. **Remember?** 3 warm-up questions from earlier missions.
3. Chunks (5 minutes each): Pip's Key idea → manipulative to play with → worked example step by step → faded example → Check-your-knowledge (6–8 questions).
4. Flip it.
5. Spot Dot's mistake.
6. Always, sometimes, never? and Explain it to the Duck.
7. Challenge (deepen, not race ahead).
8. I can… ticks → sticker → back to the map.

Sizes: tap targets ≥ 44px; body text 20px (18px at 320px); line length ≤ 60ch; one question per screen at 320px. Audio switch in the header (remembered in localStorage); Listen button on every block when on. Celebrations respect `prefers-reduced-motion`.

## Placeholders
Every mission in the syllabus appears on the map from day one. Unwritten ones show "Coming soon" with the mission title and what it covers, no questions, and are excluded from progress.
