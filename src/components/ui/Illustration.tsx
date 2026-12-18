import Image from 'next/image';

/**
 * Concept illustrations (public/illustrations/<name>.webp). They are baked images: the real PRIVOX
 * screenshots are already composed into the empty screens (see docs/illustration-compose/compose.py).
 * To replace one, drop a new file with the same name and proportions; no layout change is needed.
 */
export const ILLUSTRATIONS = {
  'hero-ecosystem': { w: 2000, h: 1125 },
  communication: { w: 1600, h: 1200 },
  dispatch: { w: 1600, h: 1200 },
  patrol: { w: 1600, h: 1200 },
  iot: { w: 1600, h: 1200 },
} as const;
export type IllustrationName = keyof typeof ILLUSTRATIONS;

const FADE = 'linear-gradient(to right,transparent,#000 7%,#000 93%,transparent),linear-gradient(to bottom,transparent,#000 7%,#000 93%,transparent)';

export default function Illustration({ name, alt, priority, caption, className = '', sizes = '(min-width:1024px) 560px, 100vw', fade = true }: {
  name: IllustrationName; alt: string; priority?: boolean; caption?: string; className?: string; sizes?: string; fade?: boolean;
}) {
  const { w, h } = ILLUSTRATIONS[name];
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-2xl" style={fade ? { WebkitMaskImage: FADE, maskImage: FADE, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' } : undefined}>
        <Image src={`/illustrations/${name}.webp`} alt={alt} width={w} height={h} priority={priority} sizes={sizes} className="h-auto w-full" />
      </div>
      {caption && <figcaption className="mt-2 text-center text-xs text-slate-400">{caption}</figcaption>}
    </figure>
  );
}
