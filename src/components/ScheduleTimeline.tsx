import { useEffect, useState } from 'react';

type Shifts = Record<number, [number, number][]>;
const DAY_START = 8 * 60; // 8:00 a. m.
const DAY_END = 21 * 60; // 9:00 p. m.
const DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

function limaNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Lima', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
  return { day, min: (Number(get('hour')) % 24) * 60 + Number(get('minute')) };
}

const fmt = (m: number) => {
  const h = Math.floor(m / 60), mm = m % 60;
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'a. m.' : 'p. m.'}`;
};
const pct = (m: number) => `${((Math.min(Math.max(m, DAY_START), DAY_END) - DAY_START) / (DAY_END - DAY_START)) * 100}%`;

/** "¿Está abierto ahora?": la línea del día con turno mañana, cierre al mediodía y turno tarde. */
export default function ScheduleTimeline({ shifts }: { shifts: Shifts }) {
  const [now, setNow] = useState<{ day: number; min: number } | null>(null);
  useEffect(() => {
    setNow(limaNow());
    const id = setInterval(() => setNow(limaNow()), 30_000);
    return () => clearInterval(id);
  }, []);

  const day = now?.day ?? 1;
  const today = shifts[day] ?? [];
  const current = now ? today.find(([a, b]) => now.min >= a && now.min < b) : undefined;
  const next = now ? today.find(([a]) => a > now.min) : undefined;
  let nextDay = '';
  if (now && !current && !next) {
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7;
      if (shifts[d]?.length) { nextDay = `${i === 1 ? 'mañana' : `el ${DAYS[d]}`} a las ${fmt(shifts[d][0][0])}`; break; }
    }
  }

  const status = !now
    ? 'Revisando la hora en Chiclayo…'
    : current ? `Abierto ahora · cerramos a las ${fmt(current[1])}`
    : next ? `Cerrado ahora · volvemos a las ${fmt(next[0])}`
    : `Cerrado ahora · abrimos ${nextDay}`;

  return (
    <div className="sketch bg-white p-6 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-lg font-extrabold">
          <span className={`size-3 rounded-full ${current ? 'bg-[#22a35a]' : 'bg-red'}`} />
          {status}
        </p>
        {now && <p className="text-sm text-ink/60">Hoy es {DAYS[day]} · {fmt(now.min)}</p>}
      </div>
      <div className="relative mt-8 h-14">
        <div className="absolute inset-y-3 left-0 right-0 rounded-full bg-[#ece7dd]" />
        {today.map(([a, b], i) => (
          <div key={i} className="absolute inset-y-3 rounded-full border-2 border-ink bg-yellow" style={{ left: pct(a), width: `calc(${pct(b)} - ${pct(a)})` }}>
            <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-bold">{i === 0 ? 'Turno mañana' : 'Turno tarde'}</span>
          </div>
        ))}
        {today.length > 1 && (
          <span className="absolute -top-1 -translate-x-1/2 whitespace-nowrap font-hand text-base text-maroon" style={{ left: pct((today[0][1] + today[1][0]) / 2) }}>
            almuerzo
          </span>
        )}
        {now && now.min >= DAY_START && now.min <= DAY_END && (
          <div className="absolute inset-y-0 w-0.5 bg-cobalt" style={{ left: pct(now.min) }}>
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-cobalt px-2 py-0.5 text-[11px] font-bold text-white">ahora</span>
          </div>
        )}
      </div>
      <div className="mt-6 flex justify-between text-xs text-ink/50">
        <span>8 a. m.</span><span>12 m.</span><span>4 p. m.</span><span>9 p. m.</span>
      </div>
    </div>
  );
}
