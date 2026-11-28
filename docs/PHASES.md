# Pitch 11 — Implementation Phases

## Phase 1 — Foundation — DONE

Astro + Phaser 3.90 + Matter scaffold. Green pitch renders. Deployed to GitHub Pages.

## Phase 2 — Ball + one player — DONE

Matter circle bodies for ball and player. Arrow-key movement. Player collides with ball.

## Phase 3 — Right goal — DONE

Goal entity with mouth, net, penalty box. Goal-line detection. Ball + player reset on score.

## Phase 4 — Kick + power — DONE

Click-hold to charge shot toward cursor. Power meter HUD. Min/max power clamp. Possession radius gate.

## Phase 5 — Left goal + score — DONE

Second goal on the left. Home/away score state. HUD showing `home – away`. 1.5s goal cooldown before reset.

## Phase 6 — Full home team — DONE

11 home players placed in 4-4-2 formation. One active, ten AI-driven. Nearest-to-ball chases, others hold formation with ball drift.

## Phase 7 — Opponent team — DONE

11 away players in mirrored 4-4-2. Both teams AI-driven (away has no player control). Ball collides with all 22.

## Phase 8 — Player switching + sprint — DONE

Q cycles active player to nearest teammate to ball. Space (hold) sprints at 1.6× base speed.

## Phase 9 — Pass vs shot — DONE

Left click (hold) charges shot toward cursor. Right click passes to nearest teammate in a 60° aim cone. Pass travels at lower speed.

## Phase 10 — Goalkeepers — NEXT

One GK per side. Tracks ball y. Dives when shot on target. Catches low-speed balls. Clears after catch.

## Phase 11 — Match state machine

KICKOFF / PLAY / GOAL / HALFTIME / FULLTIME. Clock runs. Players reset at kickoff.

## Phase 12 — HUD and pause

Clock, half indicator, pause menu with resume/restart/menu.

## Phase 13 — Results screen

Final score, stats, play again / back to menu.

## Phase 14 — Polish

Sounds, camera shake on goal, ball trail, active player ring refinement.

## Phase 15 — Deploy

GitHub Actions to Pages. Confirm live site plays a full match.
