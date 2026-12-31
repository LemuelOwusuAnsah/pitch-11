export type TimelineEventKind = 'kickoff' | 'goal' | 'halftime' | 'fulltime';

export type TimelineEvent = {
  kind: TimelineEventKind;
  minute: number;
  team?: 'home' | 'away';
  label: string;
};

export class ReplayTimeline {
  private readonly events: TimelineEvent[] = [];

  public add(ev: Omit<TimelineEvent, 'label'>): void {
    this.events.push({ ...ev, label: this.labelFor(ev) });
  }

  private labelFor(ev: Omit<TimelineEvent, 'label'>): string {
    const min = `${ev.minute}'`;
    switch (ev.kind) {
      case 'kickoff': return `Kick-off (${min})`;
      case 'goal': return `Goal — ${ev.team === 'home' ? 'Home' : 'Away'} (${min})`;
      case 'halftime': return `Half-time (${min})`;
      case 'fulltime': return `Full-time (${min})`;
    }
  }

  public all(): ReadonlyArray<TimelineEvent> {
    return this.events;
  }

  public clear(): void {
    this.events.length = 0;
  }

  public goalCount(side: 'home' | 'away'): number {
    return this.events.filter((e) => e.kind === 'goal' && e.team === side).length;
  }

  public lastGoal(): TimelineEvent | null {
    for (let i = this.events.length - 1; i >= 0; i--) {
      const e = this.events[i];
      if (e && e.kind === 'goal') return e;
    }
    return null;
  }
}
