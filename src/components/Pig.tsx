// The farm's illustrated pig heads (cut out from its own graphics). Decorative: screen readers skip them.
/* eslint-disable @next/next/no-img-element */
import { asset } from '@/lib/asset';

const pigs = {
  spotted: { width: 583, height: 487 },
  pink: { width: 585, height: 477 },
} as const;

export function Pig({ kind, className, loading = 'lazy' }: { kind: keyof typeof pigs; className?: string; loading?: 'lazy' | 'eager' }) {
  return <img src={asset(`/images/brand/pig-${kind}.webp`)} {...pigs[kind]} alt="" className={className} loading={loading} />;
}
