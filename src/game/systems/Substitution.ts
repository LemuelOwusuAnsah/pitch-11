import type { Player } from '../entities/Player';

export type Substitution = {
  outId: string;
  inId: string;
  atMinute: number;
};

export type SubstitutionError =
  | 'MAX_SUBS_REACHED'
  | 'SAME_PLAYER'
  | 'PLAYER_ALREADY_SUBBED_OUT'
  | 'PLAYER_NOT_ON_PITCH'
  | 'INVALID_MINUTE'
  | 'INVALID_MAX_SUBS';

export class SubstitutionBook {
  private readonly subbedOut: Set<string> = new Set();
  private readonly log: Substitution[] = [];
  private readonly maxSubs: number;
  private readonly maxMinute: number;
  private readonly onPitch: Set<string>;

  constructor(
    maxSubs: number = 5,
    maxMinute: number = 120,
    initialOnPitch: Iterable<string> = []
  ) {
    if (!Number.isInteger(maxSubs) || maxSubs < 0) {
      throw new Error('INVALID_MAX_SUBS');
    }
    this.maxSubs = maxSubs;
    this.maxMinute = maxMinute;
    this.onPitch = new Set(initialOnPitch);
  }

  public canSub(outPlayer: Player, inPlayer: Player, minute?: number): boolean {
    return this.validate(outPlayer, inPlayer, minute) === null;
  }

  public validate(
    outPlayer: Player,
    inPlayer: Player,
    minute?: number
  ): SubstitutionError | null {
    if (this.log.length >= this.maxSubs) return 'MAX_SUBS_REACHED';
    if (outPlayer.id === inPlayer.id) return 'SAME_PLAYER';
    if (this.subbedOut.has(outPlayer.id)) return 'PLAYER_ALREADY_SUBBED_OUT';
    if (this.onPitch.size > 0 && !this.onPitch.has(outPlayer.id)) {
      return 'PLAYER_NOT_ON_PITCH';
    }
    if (minute !== undefined && !this.isValidMinute(minute)) {
      return 'INVALID_MINUTE';
    }
    return null;
  }

  public record(outPlayer: Player, inPlayer: Player, minute: number): boolean {
    const error = this.validate(outPlayer, inPlayer, minute);
    if (error !== null) return false;

    this.subbedOut.add(outPlayer.id);
    this.onPitch.delete(outPlayer.id);
    this.onPitch.add(inPlayer.id);
    this.log.push({ outId: outPlayer.id, inId: inPlayer.id, atMinute: minute });
    return true;
  }

  /** Undo the most recent substitution. Returns the removed entry, or null. */
  public undo(): Substitution | null {
    const last = this.log.pop();
    if (!last) return null;

    this.subbedOut.delete(last.outId);
    this.onPitch.delete(last.inId);
    this.onPitch.add(last.outId);
    return last;
  }

  public remaining(): number {
    return Math.max(0, this.maxSubs - this.log.length);
  }

  public usedCount(): number {
    return this.log.length;
  }

  public all(): ReadonlyArray<Substitution> {
    return [...this.log];
  }

  public subsAtMinute(minute: number): Substitution[] {
    return this.log.filter((s) => s.atMinute === minute);
  }

  public wasSubbedOut(playerId: string): boolean {
    return this.subbedOut.has(playerId);
  }

  public isOnPitch(playerId: string): boolean {
    return this.onPitch.has(playerId);
  }

  public summary(): {
    used: number;
    remaining: number;
    maxSubs: number;
    entries: number;
  } {
    return {
      used: this.log.length,
      remaining: this.remaining(),
      maxSubs: this.maxSubs,
      entries: this.log.length,
    };
  }

  private isValidMinute(minute: number): boolean {
    return Number.isInteger(minute) && minute >= 0 && minute <= this.maxMinute;
  }
}