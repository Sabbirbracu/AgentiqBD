import Image from 'next/image';
import { BlogArt } from '@/components/blog/blog-art';
import type { BlogCover as Cover } from '@/lib/blog';
import { cn } from '@/lib/utils';

/** A post's cover: a photo or a drawn illustration. Fills its parent; give it a size or aspect ratio. */
export function BlogCover({ cover, sizes, priority, className }: { cover: Cover; sizes: string; priority?: boolean; className?: string }) {
  if (typeof cover === 'string') return <BlogArt art={cover} className={className} />;
  // `relative` would fight an `absolute` in className, so tailwind-merge (cn) keeps whichever comes last.
  return (
    <div className={cn('relative overflow-hidden bg-paper-200', className)}>
      <Image src={cover.src} alt={cover.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
