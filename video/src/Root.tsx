import { Composition } from 'remotion';
import { Reanimatie, totaal } from './Reanimatie';

export const FPS = 30;

export const Root = () => (
  <Composition
    id="Reanimatie"
    component={Reanimatie}
    durationInFrames={totaal}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
