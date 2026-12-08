export interface Outlet {
  id: string;
  name: string;
  badge: string;
  address: string;
  openHour: number;
  closeHour: number;
  hoursLabel: string;
  rating: string;
  vibeTags: string[];
  description: string;
  mapsUrl: string;
  gofoodUrl: string;
  image: string;
}

export function getWibTime(): { hours: number; minutes: number; formatted: string } {
  const now = new Date();
  const wibString = now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const [hStr, mStr] = wibString.split(':');
  return {
    hours: Number(hStr),
    minutes: Number(mStr),
    formatted: wibString,
  };
}

export function isOutletOpenWib(outlet: Pick<Outlet, 'openHour' | 'closeHour'>): boolean {
  const { hours } = getWibTime();
  // Normalize overnight hours (e.g. closeHour 26 = 02:00 next day)
  const effectiveHour = hours < outlet.openHour && outlet.closeHour > 24 ? hours + 24 : hours;
  return effectiveHour >= outlet.openHour && effectiveHour < outlet.closeHour;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
