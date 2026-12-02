export interface StarParticle {
  id: number;
  xPercent: number;
  yPercent: number;
  sizePx: number;
  opacity: number;
  tint: 'white' | 'lavender' | 'gold';
}

/**
 * Generates deterministic cosmic dust/starfield particle coordinates so
 * server-rendered HTML and client hydration match with zero flicker.
 */
export function generateStarfield(count = 48, seed = 10817): StarParticle[] {
  const safeCount = Math.max(0, Math.min(200, Math.floor(count)));
  let state = seed >>> 0;

  const nextRandom = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };

  const particles: StarParticle[] = [];
  for (let i = 0; i < safeCount; i += 1) {
    const rX = nextRandom();
    const rY = nextRandom();
    const rSize = nextRandom();
    const rOpacity = nextRandom();
    const rTint = nextRandom();

    const tint: StarParticle['tint'] =
      rTint > 0.88 ? 'gold' : rTint > 0.45 ? 'lavender' : 'white';

    particles.push({
      id: i,
      xPercent: Math.round(rX * 960 + 20) / 10,
      yPercent: Math.round(rY * 980 + 10) / 10,
      sizePx: Math.round((1 + rSize * 2.2) * 10) / 10,
      opacity: Math.round((0.16 + rOpacity * 0.44) * 100) / 100,
      tint,
    });
  }

  return particles;
}
