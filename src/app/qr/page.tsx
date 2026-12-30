import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import QRGenerator from './QRGenerator';

export const metadata: Metadata = pageMetadata({
  title: 'QR Generator',
  description:
    'Create QR codes for links, WiFi networks, email addresses, and phone numbers. Adjust dot styles, colors, and gradients, then download a PNG.',
  shareDescription:
    'Encode links, WiFi networks, email addresses, and phone numbers as QR codes and export a PNG.',
  path: '/qr',
});

export default function QRGeneratorPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / QR"
      currentPath="/qr"
      title="QR Generator"
      description="Encode a link, WiFi network, email address, or phone number as a QR code, adjust its styling, and export a PNG."
    >
      <QRGenerator />
    </ToolPageShell>
  );
}
