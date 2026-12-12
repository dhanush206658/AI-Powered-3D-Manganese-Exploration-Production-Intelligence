import { useEffect, useRef } from 'react';
import { useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useStore } from '../../store/useStore';

export const CameraControls3D = () => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  
  const focusCoords = useStore((state) => state.cameraFocusCoords);
  const resetCount = useStore((state) => state.cameraResetCount);

  // Smoothly interpolate camera when fly-to coordinates update
  useEffect(() => {
    if (focusCoords && controlsRef.current) {
      const [lat, lng] = focusCoords;
      const targetX = (lng - 80.0) * 10;
      const targetZ = -(lat - 21.0) * 10;

      // Animate controls target & camera position
      controlsRef.current.target.set(targetX, 0, targetZ);
      camera.position.set(targetX + 5, 12, targetZ + 15);
      controlsRef.current.update();
    }
  }, [focusCoords, camera]);

  // Handle Camera Reset
  useEffect(() => {
    if (resetCount > 0 && controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      camera.position.set(25, 25, 35);
      controlsRef.current.update();
    }
  }, [resetCount, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.05}
      maxPolarAngle={Math.PI / 2.1}
      minDistance={5}
      maxDistance={120}
    />
  );
};
