import type { Player } from '../entities/Player';

export type Substitution = {
  outId: string;
  inId: string;
  atMinute: number;
};

export class SubstitutionBook {
  private readonly used: Set<string> = new Set();
  private readonly log: Substitution[] = [];
  private readonly maxSubs: number;

  constructor(maxSubs: number = 5) {
    this.maxSubs = maxSubs;
  }

  public canSub(outPlayer: Player, inPlayer: Player): boolean {
    if (this.log.length >= this.maxSubs) return false;
    if (this.used.has(outPlayer.id)) return false;
    if (this.used.has(inPlayer.id)) return false;
    return true;
  }

  public record(outPlayer: Player, inPlayer: Player, minute: number): boolean {
    if (!this.canSub(outPlayer, inPlayer)) return false;
    this.used.add(outPlayer.id);
    this.used.add(inPlayer.id);
    this.log.push({ outId: outPlayer.id, inId: inPlayer.id, atMinute: minute });
    return true;
  }

  public remaining(): number {
    return Math.max(0, this.maxSubs - this.log.length);
  }

  public all(): ReadonlyArray<Substitution> {
    return this.log;
  }
}
