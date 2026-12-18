import Image from 'next/image';
import { useTranslations } from 'next-intl';

/** Browser-style frame. Without src it shows an honest "screenshot to be added" slot. */
export default function ScreenFrame({ src, alt, caption, label }: { src?: string; alt?: string; caption?: string; label?: string }) {
  const t = useTranslations('common');
  return (
    <figure className="w-full min-w-0">
      <div className="rounded-xl border border-white/10 bg-[#0b1220] shadow-glass overflow-hidden">
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-white/[0.03]" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" /><span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        {src ? (
          <Image src={src} alt={alt ?? ''} width={1280} height={860} className="w-full h-auto" priority sizes="(min-width:1024px) 600px, 100vw" />
        ) : (
          <div className="aspect-[3/2] grid place-items-center text-center px-6 grid-bg">
            <div>
              <div className="text-sm font-medium text-slate-300">{label}</div>
              <div className="mt-1 text-xs text-slate-400">{t('screenSoon')}</div>
            </div>
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-xs text-slate-400">{caption}</figcaption>}
    </figure>
  );
}
