export type GeocodeResult = {
  address: string;
  lat: number;
  lng: number;
};

function stableHash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Prototype-only geocode: deterministic coordinates derived from input.
export async function geocodeAddress(address: string): Promise<GeocodeResult | null> {
  const q = address.trim();
  if (!q) return null;

  // If you later add a real geocoding provider, swap this implementation.
  const baseLat = 37.7749;
  const baseLng = -122.4194;
  const h = stableHash(q);
  const dLat = ((h % 2000) - 1000) / 100000;
  const dLng = (((h / 2000) % 2000) - 1000) / 100000;
  return { address: q, lat: baseLat + dLat, lng: baseLng + dLng };
}

