import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import TwoFactorQR from './TwoFactorQR';

export const metadata: Metadata = pageMetadata({
  title: '2FA QR Generator',
  description:
    'Convert a TOTP or HOTP secret or an otpauth:// URI into a scannable QR code for Google Authenticator, Authy, Yubico Authenticator, and other authenticator apps.',
  shareDescription:
    'Convert TOTP and HOTP secrets into scannable QR codes for authenticator apps.',
  path: '/2fa',
});

export default function TwoFactorQRPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / 2FA"
      currentPath="/2fa"
      title="2FA QR Generator"
      description="Convert a TOTP or HOTP secret, or a pasted otpauth:// URI, into a scannable QR code for an authenticator app."
    >
      <TwoFactorQR />
    </ToolPageShell>
  );
}
