import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import CoverQuad from './CoverQuad';

export const metadata: Metadata = pageMetadata({
  title: 'CoverQuad',
  description:
    'Apple killed off the classic 2×2 album-art playlist cover, so we brought it back. Upload four album covers or search the Cover Art Archive, and export a square PNG up to 3000 px.',
  shareDescription:
    'Rebuild the classic 2×2 playlist cover. Four covers in, one square PNG out at up to 3000 px.',
  path: '/coverquad',
});

export default function CoverQuadPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / QUAD"
      currentPath="/coverquad"
      title="CoverQuad"
      description={
        'Apple killed off the classic 2×2 album-art playlist cover, so we brought it back. Upload four album covers or search the Cover Art Archive, and export a square PNG up to 3000 px.'
      }
    >
      <CoverQuad />
    </ToolPageShell>
  );
}
