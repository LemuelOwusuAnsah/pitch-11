export type EventKind =
  | 'kickoff'
  | 'goal'
  | 'save'
  | 'tackle'
  | 'pass'
  | 'shot'
  | 'corner'
  | 'throwin'
  | 'foul'
  | 'halftime'
  | 'fulltime';

export type GameEvent = {
  kind: EventKind;
  minute: number;
  team?: 'home' | 'away';
  meta?: string;
};

export class EventLog {
  private readonly events: GameEvent[] = [];
  private readonly maxEvents: number;

  constructor(maxEvents: number = 500) {
    this.maxEvents = maxEvents;
  }

  public add(ev: GameEvent): void {
    this.events.push(ev);
    if (this.events.length > this.maxEvents) {
      this.events.shift();
    }
  }

  public all(): ReadonlyArray<GameEvent> {
    return this.events;
  }

  public byKind(kind: EventKind): GameEvent[] {
    return this.events.filter((e) => e.kind === kind);
  }

  public byTeam(team: 'home' | 'away'): GameEvent[] {
    return this.events.filter((e) => e.team === team);
  }

  public last(kind: EventKind): GameEvent | null {
    for (let i = this.events.length - 1; i >= 0; i--) {
      const e = this.events[i];
      if (e && e.kind === kind) return e;
    }
    return null;
  }

  public count(kind: EventKind): number {
    return this.events.filter((e) => e.kind === kind).length;
  }

  public clear(): void {
    this.events.length = 0;
  }
}
