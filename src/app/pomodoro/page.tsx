import type { Metadata } from 'next';
import ToolPageShell from '@/components/ToolPageShell';
import { pageMetadata } from '@/lib/metadata';
import PomodoroTimer from './PomodoroTimer';

export const metadata: Metadata = pageMetadata({
  title: 'Pomodoro Timer',
  description:
    'Browser Pomodoro timer with custom work and break durations and a running count of completed sessions.',
  shareDescription:
    'Pomodoro timer with custom work and break durations and a running session count.',
  path: '/pomodoro',
});

export default function PomodoroPage() {
  return (
    <ToolPageShell
      eyebrow="REF / POMODORO"
      currentPath="/pomodoro"
      title="Pomodoro Timer"
      description="Set work and break durations, start the countdown, and track completed sessions."
    >
      <PomodoroTimer />
    </ToolPageShell>
  );
}
