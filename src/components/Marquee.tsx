import { marquee } from "../data/content";

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 list-none items-center" aria-hidden={hidden || undefined}>
      {marquee.map((m) => (
        <li key={m} className="flex items-center gap-8 pr-8 text-lg font-bold tracking-tight text-soft sm:text-xl">
          {m}
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="mt-20 overflow-hidden border-y border-line bg-card/50 py-5" role="group" aria-label={`Areas of expertise: ${marquee.join(", ")}`}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
