import React from 'react';
import { Composition } from 'remotion';
import { SupernovaReels } from './SupernovaReels';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="SupernovaReels"
      component={SupernovaReels}
      durationInFrames={360}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
