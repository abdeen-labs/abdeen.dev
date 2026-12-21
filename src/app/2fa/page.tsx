import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import TwoFactorQR from './TwoFactorQR';

export const metadata: Metadata = pageMetadata({
  title: '2FA QR Generator',
  description:
    'Turn a TOTP or HOTP secret or an otpauth:// URI into a scannable QR code for Google Authenticator, Authy, Yubico Authenticator, or any other authenticator app.',
  shareDescription:
    'Turn TOTP and HOTP secrets into QR codes ready for an authenticator app.',
  path: '/2fa',
});

export default function TwoFactorQRPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / 2FA"
      currentPath="/2fa"
      title="2FA QR Generator"
      description="Converts a TOTP or HOTP secret, or a pasted otpauth:// URI, into a QR code ready for your authenticator app."
    >
      <TwoFactorQR />
    </ToolPageShell>
  );
}
