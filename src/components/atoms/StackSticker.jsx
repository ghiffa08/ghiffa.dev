import { Sticker } from './Sticker';
import pythonSticker from './python.svg?inline';

const logos = [
  [/\breact(?:js|\b)/i, 'react'],
  [/\bnext(?:\.?js|\b)/i, 'nextjs'],
  [/\btailwind/i, 'tailwind'],
  [/\blaravel\b/i, 'laravel'],
  [/\bnode(?:\.?js|\b)/i, 'nodejs'],
  [/\bexpress(?:js|\b)/i, 'express'],
  [/\bpostgres/i, 'postgresql'],
  [/\bmysql\b/i, 'mysql'],
  [/\bsupabase\b/i, 'supabase'],
  [/\btypescript\b|^ts$/i, 'typescript'],
  [/\bjavascript\b|^js$/i, 'javascript'],
  [/\bphp\b/i, 'php'],
  [/\bpython\b/i, 'python', pythonSticker],
  [/\bflutter\b/i, 'flutter'],
  [/\bdart\b/i, 'dart'],
  [/\bc\+\+/i, 'cplusplus'],
  [/\barduino/i, 'arduino'],
  [/\braspberry/i, 'raspberrypi'],
  [/\bfigma|\bui\/ux|\bweb design/i, 'figma'],
  [/\bgit\b/i, 'git'],
  [/\bvs code|visual studio code|\bvscode/i, 'vscode'],
];

export function StackSticker({ tech, className = 'size-5 shrink-0', fallback = null }) {
  const logo = logos.find(([pattern]) => pattern.test(tech));
  if (logo) {
    const [, name, src] = logo;
    return <Sticker name={`stack/${name}`} src={src} className={className} />;
  }
  if (/esp32|pcb|microcontroller|embedded/i.test(tech)) {
    return <Sticker name="chip" className={className} />;
  }
  return fallback;
}

const services = [
  { tech: 'Flutter', label: 'Mobile', tilt: '-rotate-6' },
  { tech: 'React', label: 'Web', tilt: 'rotate-6' },
  { tech: 'Arduino', label: 'IoT', tilt: '-rotate-3' },
];

export function ServiceStickers() {
  return services.map(({ tech, label, tilt }) => (
    <div key={tech} title={tech} className="flex flex-col items-center gap-2">
      <StackSticker tech={tech} className={`size-14 sm:size-16 ${tilt}`} />
      <span className="text-xs font-semibold tracking-wide">{label}</span>
    </div>
  ));
}
