'use client';

import { useRef } from 'react';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';
import animationData from '../../../../public/assets/animations/security.json';

function LottieSecurityComponent() {
  const lottieRef = useRef<LottieRefCurrentProps | null>(null);

  return (
    <div
      onMouseEnter={() => lottieRef.current?.play()}
      onMouseLeave={() => lottieRef.current?.stop()}
      style={{
        width: 250,
        height: 250,
        cursor: 'pointer',
      }}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={false}
        autoplay={false}
      />
    </div>
  );
}

export default LottieSecurityComponent;
