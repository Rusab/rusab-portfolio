import BackgroundCanvas from './BackgroundCanvas';

export default function ScarletStorm({ scarlet }: { scarlet: boolean }) {
  return <BackgroundCanvas kind="storm" scarlet={scarlet} className="opacity-50" />;
}
