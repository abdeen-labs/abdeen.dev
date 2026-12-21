import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import CoverQuad from './CoverQuad';

export const metadata: Metadata = pageMetadata({
  title: 'CoverQuad',
  description:
    'Apple killed off the classic 2×2 album-art playlist cover, so we brought it back. Drop in four album covers—or search the Cover Art Archive—and export a single square PNG up to 3000 px.',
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
        'Apple retired the 2×2 playlist cover. CoverQuad rebuilds it: four covers in, one square PNG out at up to 3000 px. Upload files or search the Cover Art Archive.'
      }
    >
      <CoverQuad />
    </ToolPageShell>
  );
}
