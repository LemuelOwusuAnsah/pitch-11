import type { Toast } from './Toast';

export class Countdown {
  private readonly toast: Toast;
  private remaining = 0;
  private stepIndex = 0;
  private readonly steps: ReadonlyArray<string>;

  constructor(toast: Toast, steps: ReadonlyArray<string> = ['3', '2', '1', 'GO']) {
    this.toast = toast;
    this.steps = steps;
  }

  public start(): void {
    this.stepIndex = 0;
    this.remaining = 0;
    this.advance();
  }

  public isActive(): boolean {
    return this.stepIndex < this.steps.length;
  }

  public tick(deltaMs: number): void {
    if (!this.isActive()) return;
    this.remaining -= deltaMs;
    if (this.remaining <= 0) {
      this.advance();
    }
  }

  private advance(): void {
    const text = this.steps[this.stepIndex];
    if (text === undefined) return;
    this.toast.show({ text, durationMs: 700 });
    this.stepIndex += 1;
    this.remaining = 700;
  }

  public stop(): void {
    this.stepIndex = this.steps.length;
    this.remaining = 0;
  }
}
