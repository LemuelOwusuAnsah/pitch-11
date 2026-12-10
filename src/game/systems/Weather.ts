export type Weather = 'clear' | 'rain' | 'snow' | 'wind';

export type WeatherEffects = {
  ballDragMultiplier: number;
  playerSpeedMultiplier: number;
  ballBounceMultiplier: number;
};

export function effectsFor(weather: Weather): WeatherEffects {
  switch (weather) {
    case 'clear':
      return { ballDragMultiplier: 1, playerSpeedMultiplier: 1, ballBounceMultiplier: 1 };
    case 'rain':
      return { ballDragMultiplier: 0.85, playerSpeedMultiplier: 0.95, ballBounceMultiplier: 1.1 };
    case 'snow':
      return { ballDragMultiplier: 0.75, playerSpeedMultiplier: 0.85, ballBounceMultiplier: 0.9 };
    case 'wind':
      return { ballDragMultiplier: 0.9, playerSpeedMultiplier: 1, ballBounceMultiplier: 1.05 };
  }
}

export function randomWeather(): Weather {
  const pool: Weather[] = ['clear', 'clear', 'clear', 'rain', 'wind', 'snow'];
  const idx = Math.floor(Math.random() * pool.length);
  return pool[idx] ?? 'clear';
}
