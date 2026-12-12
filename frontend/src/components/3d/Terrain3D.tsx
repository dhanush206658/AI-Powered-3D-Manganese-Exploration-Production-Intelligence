import { useMemo } from 'react';
import * as THREE from 'three';
import { useStore } from '../../store/useStore';

export const Terrain3D = () => {
  const layers = useStore((state) => state.layers);

  // Generate procedural DEM heightmap terrain geometry
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(80, 80, 128, 128);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Sinusoidal elevation algorithm mimicking Indian manganese plateau topography (Balaghat/Keonjhar hills)
      const z =
        Math.sin(x * 0.1) * 3.5 +
        Math.cos(y * 0.12) * 4.2 +
        Math.sin((x + y) * 0.2) * 1.8 +
        Math.cos(Math.sqrt(x * x + y * y) * 0.15) * 2.5;
      pos.setZ(i, z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Dynamic texture / material based on satellite vs terrain view
  const material = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: layers.satellite ? '#263d2e' : '#1e293b',
      roughness: 0.85,
      metalness: 0.15,
      wireframe: !layers.terrain,
      flatShading: true,
    });
  }, [layers.satellite, layers.terrain]);

  return (
    <mesh geometry={geometry} material={material} rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow castShadow />
  );
};
