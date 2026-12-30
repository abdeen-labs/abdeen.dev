import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import CoverQuad from './CoverQuad';

export const metadata: Metadata = pageMetadata({
  title: 'CoverQuad',
  description:
    'Combine four album covers into a 2×2 square PNG for playlists, up to 3000 px. Upload local image files or search the Cover Art Archive.',
  shareDescription:
    'Combine four album covers into a 2×2 square PNG up to 3000 px.',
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
        'Combine four album covers into a 2×2 square PNG at up to 3000 px. Upload image files or search the Cover Art Archive.'
      }
    >
      <CoverQuad />
    </ToolPageShell>
  );
}
