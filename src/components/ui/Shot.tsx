import Image from 'next/image';

const SIZE = { map: [1400, 875], radio: [540, 721], phone: [418, 900], tasks: [420, 909], 'patrol-checkpoints': [1280, 860] } as const;

/** A real interface screenshot in a plain rounded frame (no drawn hardware). Portrait ones are for phones and radios. */
export default function Shot({ name, alt, className = '' }: { name: keyof typeof SIZE; alt: string; className?: string }) {
  const [w, h] = SIZE[name];
  return (
    <Image src={`/screens/${name}.webp`} alt={alt} width={w} height={h} sizes="(min-width:1024px) 400px, 70vw"
      className={`h-auto rounded-2xl border border-white/15 shadow-glass ${className}`} />
  );
}
