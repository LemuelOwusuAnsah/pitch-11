export class MatchClock {
  private elapsedMs = 0;
  private running = false;
  private readonly realTotalMs: number;
  private readonly gameTotalMin: number;

  constructor(realTotalMs: number, gameTotalMin: number) {
    this.realTotalMs = realTotalMs;
    this.gameTotalMin = gameTotalMin;
  }

  public start(): void {
    this.running = true;
  }

  public stop(): void {
    this.running = false;
  }

  public reset(): void {
    this.elapsedMs = 0;
    this.running = false;
  }

  public tick(deltaMs: number): void {
    if (!this.running) return;
    this.elapsedMs = Math.min(this.realTotalMs, this.elapsedMs + deltaMs);
    if (this.elapsedMs >= this.realTotalMs) {
      this.running = false;
    }
  }

  public isRunning(): boolean {
    return this.running;
  }

  public isFinished(): boolean {
    return this.elapsedMs >= this.realTotalMs;
  }

  public gameMinute(): number {
    if (this.realTotalMs === 0) return 0;
    const frac = this.elapsedMs / this.realTotalMs;
    return Math.min(this.gameTotalMin, Math.floor(frac * this.gameTotalMin));
  }

  public halfMinute(): number {
    return this.gameMinute() % 45;
  }

  public timeLeftMs(): number {
    return Math.max(0, this.realTotalMs - this.elapsedMs);
  }

  public display(): string {
    const m = this.gameMinute();
    return String(m).padStart(2, '0') + "'";
  }
}
