import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import PasswordGenerator from './PasswordGenerator';

export const metadata: Metadata = pageMetadata({
  title: 'Password Generator',
  description:
    'Generate Apple Keychain-style memorable passwords or diceware passphrases from the EFF Large and BIP-39 word lists, with entropy calculated in bits.',
  shareDescription:
    'Memorable passwords and diceware passphrases with an entropy estimate for each result.',
  path: '/pwgen',
});

export default function PasswordGeneratorPage() {
  return (
    <ToolPageShell
      wide
      eyebrow="REF / PWGEN"
      currentPath="/pwgen"
      title="Password Generator"
      description="Generate memorable passwords or diceware passphrases. Each result reports its entropy in bits."
    >
      <div className="tool-note" role="note">
        <span className="tool-note__kicker abd-warning"><Icon name="warning-triangle" />Note</span>
        <div className="tool-note__grid">
          <div>
            <h3>Why this exists</h3>
            <p>
              Apple Keychain used to generate passwords in this format. This
              tool recreates that generator.
            </p>
          </div>
          <div>
            <h3>Before you use one</h3>
            <p>
              Memorable mode is for nostalgia and is not secure. For important
              accounts, use your password manager&apos;s generator instead.
            </p>
          </div>
        </div>
      </div>
      <PasswordGenerator />
    </ToolPageShell>
  );
}
