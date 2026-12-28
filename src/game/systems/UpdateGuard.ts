export class UpdateGuard {
  private paused = false;

  public setPaused(paused: boolean): void {
    this.paused = paused;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public allow(): boolean {
    return !this.paused;
  }
}
