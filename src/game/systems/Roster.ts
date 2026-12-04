import type { Player } from '../entities/Player';
import type { PlayerRole } from '../entities/PlayerRole';
import { roleFromSlotIndex } from '../entities/PlayerRole';

export type RosterEntry = {
  player: Player;
  slotIndex: number;
  role: PlayerRole;
};

export type Roster = {
  entries: RosterEntry[];
  side: 'home' | 'away';
};

export function buildRoster(players: ReadonlyArray<Player>, side: 'home' | 'away'): Roster {
  return {
    side,
    entries: players.map((player, slotIndex) => ({
      player,
      slotIndex,
      role: roleFromSlotIndex(slotIndex),
    })),
  };
}

export function findByRole(roster: Roster, role: PlayerRole): RosterEntry[] {
  return roster.entries.filter((e) => e.role === role);
}

export function goalkeeperOf(roster: Roster): RosterEntry | null {
  return roster.entries.find((e) => e.role === 'gk') ?? null;
}
