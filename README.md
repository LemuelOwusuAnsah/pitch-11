# Pitch 11

A browser-based 2D top-down football game. 11v11, real physics, working match state.

## Live

https://lemuelowusuansah.github.io/pitch-11/

## Stack

- Astro 5
- TypeScript (strict)
- Phaser 3.90.0
- Matter Physics (via Phaser)

## Controls

| Key | Action |
| --- | --- |
| Arrow keys / WASD | Move active player |
| Q | Switch active player (nearest to ball) |
| Space (hold) | Sprint |
| Left click (hold) | Charge shot toward cursor |
| Right click | Pass to teammate in cursor direction |

## Status

Phase 9 of 15 complete. See [docs/PHASES.md](docs/PHASES.md) for the full tracker.

Current gameplay: 22 players (11v11) in 4-4-2 formation, ball physics, goals both ends, score tracking, kick with power, pass, switch, sprint.

## Development

    npm install
    npm run dev

Local dev: http://localhost:4321/pitch-11/

## Build

    npm run build

Output: dist/
