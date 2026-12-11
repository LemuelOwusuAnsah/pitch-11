export type Frame = {
  t: number;
  ballX: number;
  ballY: number;
};

export class ReplayBuffer {
  private readonly frames: Frame[] = [];
  private readonly maxFrames: number;

  constructor(maxFrames: number = 300) {
    this.maxFrames = maxFrames;
  }

  public push(frame: Frame): void {
    this.frames.push(frame);
    if (this.frames.length > this.maxFrames) {
      this.frames.shift();
    }
  }

  public last(seconds: number): ReadonlyArray<Frame> {
    if (this.frames.length === 0) return [];
    const newest = this.frames[this.frames.length - 1];
    if (!newest) return [];
    const cutoff = newest.t - seconds * 1000;
    return this.frames.filter((f) => f.t >= cutoff);
  }

  public clear(): void {
    this.frames.length = 0;
  }
}
