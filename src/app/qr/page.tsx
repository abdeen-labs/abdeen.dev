import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import QRGenerator from './QRGenerator';

export const metadata: Metadata = pageMetadata({
  title: 'QR Generator',
  description:
    'Create custom QR codes for links, WiFi networks, emails, and phone numbers. Tweak the dot styles, colors, and gradients, then download a crisp PNG.',
  shareDescription:
    'Encode links, WiFi, email, and phone numbers as QR codes. Customize the design and export a PNG.',
  path: '/qr',
});

export default function QRGeneratorPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / QR"
      currentPath="/qr"
      title="QR Generator"
      description="Encode a link, WiFi credential, email, or phone number as a scannable code. Customize the design, check the preview, and export a PNG."
    >
      <QRGenerator />
    </ToolPageShell>
  );
}
