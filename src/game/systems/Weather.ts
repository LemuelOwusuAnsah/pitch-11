export type Weather = 'clear' | 'rain' | 'snow' | 'wind';

export type WeatherEffects = {
  ballDragMultiplier: number;
  playerSpeedMultiplier: number;
  ballBounceMultiplier: number;
};

export type WeatherMeta = {
  label: string;
  description: string;
  severity: 0 | 1 | 2 | 3;
};

export type WeatherProfile = {
  effects: WeatherEffects;
  meta: WeatherMeta;
  weight: number;
};

const WEATHER_TYPES: readonly Weather[] = ['clear', 'rain', 'snow', 'wind'] as const;

const PROFILES: Record<Weather, WeatherProfile> = {
  clear: {
    effects: { ballDragMultiplier: 1, playerSpeedMultiplier: 1, ballBounceMultiplier: 1 },
    meta: { label: 'Clear', description: 'Ideal conditions.', severity: 0 },
    weight: 3,
  },
  rain: {
    effects: { ballDragMultiplier: 0.85, playerSpeedMultiplier: 0.95, ballBounceMultiplier: 1.1 },
    meta: { label: 'Rain', description: 'Slick pitch, heavier ball.', severity: 1 },
    weight: 1,
  },
  snow: {
    effects: { ballDragMultiplier: 0.75, playerSpeedMultiplier: 0.85, ballBounceMultiplier: 0.9 },
    meta: { label: 'Snow', description: 'Slow, heavy going.', severity: 2 },
    weight: 1,
  },
  wind: {
    effects: { ballDragMultiplier: 0.9, playerSpeedMultiplier: 1, ballBounceMultiplier: 1.05 },
    meta: { label: 'Wind', description: 'Unpredictable ball flight.', severity: 1 },
    weight: 1,
  },
};

export function isWeather(value: unknown): value is Weather {
  return typeof value === 'string' && (WEATHER_TYPES as readonly string[]).includes(value);
}

export function effectsFor(weather: Weather): WeatherEffects {
  const profile = PROFILES[weather];
  if (!profile) {
    // Exhaustiveness guard for runtime safety.
    return { ...PROFILES.clear.effects };
  }
  return { ...profile.effects };
}

export function metaFor(weather: Weather): WeatherMeta {
  return { ...(PROFILES[weather]?.meta ?? PROFILES.clear.meta) };
}

export function profileFor(weather: Weather): WeatherProfile {
  const profile = PROFILES[weather] ?? PROFILES.clear;
  return {
    effects: { ...profile.effects },
    meta: { ...profile.meta },
    weight: profile.weight,
  };
}

export function allWeathers(): readonly Weather[] {
  return WEATHER_TYPES;
}

export function randomWeather(rng: () => number = Math.random): Weather {
  const totalWeight = WEATHER_TYPES.reduce((sum, w) => sum + PROFILES[w].weight, 0);
  let roll = rng() * totalWeight;
  for (const w of WEATHER_TYPES) {
    roll -= PROFILES[w].weight;
    if (roll < 0) return w;
  }
  return 'clear';
}

/** Blend two weather effect sets by a factor in [0, 1]. 0 = a, 1 = b. */
export function blendEffects(
  a: WeatherEffects,
  b: WeatherEffects,
  t: number
): WeatherEffects {
  const clamped = Math.min(1, Math.max(0, t));
  const lerp = (x: number, y: number) => x + (y - x) * clamped;
  return {
    ballDragMultiplier: lerp(a.ballDragMultiplier, b.ballDragMultiplier),
    playerSpeedMultiplier: lerp(a.playerSpeedMultiplier, b.playerSpeedMultiplier),
    ballBounceMultiplier: lerp(a.ballBounceMultiplier, b.ballBounceMultiplier),
  };
}

/** Apply effects to a base value, e.g. base speed × playerSpeedMultiplier. */
export function applyEffects(
  base: { speed: number; drag: number; bounce: number },
  effects: WeatherEffects
): { speed: number; drag: number; bounce: number } {
  return {
    speed: base.speed * effects.playerSpeedMultiplier,
    drag: base.drag * effects.ballDragMultiplier,
    bounce: base.bounce * effects.ballBounceMultiplier,
  };
}

/** Stateful holder for the current weather, with transition history. */
export class WeatherState {
  private current: Weather;
  private readonly history: Weather[] = [];

  constructor(initial: Weather = 'clear') {
    this.current = isWeather(initial) ? initial : 'clear';
    this.history.push(this.current);
  }

  public get(): Weather {
    return this.current;
  }

  public effects(): WeatherEffects {
    return effectsFor(this.current);
  }

  public set(next: Weather): boolean {
    if (!isWeather(next) || next === this.current) return false;
    this.current = next;
    this.history.push(next);
    return true;
  }

  public roll(rng: () => number = Math.random): Weather {
    const next = randomWeather(rng);
    this.set(next);
    return this.current;
  }

  public transitions(): readonly Weather[] {
    return [...this.history];
  }
}