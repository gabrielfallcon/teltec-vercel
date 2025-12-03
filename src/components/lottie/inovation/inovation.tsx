'use client';

import { useRef } from 'react';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';
import animationData from '../../../../public/assets/animations/inovation.json';

function LottieInovationComponent() {
  const lottieRef = useRef<LottieRefCurrentProps | null>(null);

  return (
    <div
      onMouseEnter={() => lottieRef.current?.play()}
      onMouseLeave={() => lottieRef.current?.stop()}
      style={{
        width: 300,
        height: 300,
        cursor: 'pointer',
        alignSelf: 'center',
      }}
    >
      <Lottie
        lottieRef={lottieRef}
        animationData={animationData}
        loop={true}
        autoplay={true}
      />
    </div>
  );
}

export default LottieInovationComponent;
