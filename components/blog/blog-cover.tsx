import Image from 'next/image';
import { BlogArt } from '@/components/blog/blog-art';
import type { BlogCover as Cover } from '@/lib/blog';
import { cn } from '@/lib/utils';

type Props = {
  cover: Cover;
  sizes: string;
  priority?: boolean;
  /** `contain` shows the whole photo, with a blurred copy of it filling any spare edge. */
  fit?: 'cover' | 'contain';
  className?: string;
};

/** A post's cover: a photo or a drawn illustration. Fills its parent; give it a size or aspect ratio. */
export function BlogCover({ cover, sizes, priority, fit = 'cover', className }: Props) {
  if (typeof cover === 'string') return <BlogArt art={cover} className={className} />;
  // `relative` would fight an `absolute` in className, so tailwind-merge (cn) keeps whichever comes last.
  return (
    <div className={cn('relative overflow-hidden bg-paper-200', className)}>
      {fit === 'contain' && <Image src={cover.src} alt="" aria-hidden fill sizes="64px" className="scale-125 object-cover blur-xl" />}
      <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className={fit === 'contain' ? 'object-contain' : 'object-cover'} />
    </div>
  );
}
