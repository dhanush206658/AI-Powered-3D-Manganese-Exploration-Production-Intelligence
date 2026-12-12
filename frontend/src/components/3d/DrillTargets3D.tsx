import { Html } from '@react-three/drei';
import { useStore, Zone } from '../../store/useStore';
import { Target } from 'lucide-react';

interface DrillTargets3DProps {
  zones: Zone[];
}

export const DrillTargets3D = ({ zones }: DrillTargets3DProps) => {
  const showDrill = useStore((state) => state.layers.drillTargets);

  if (!showDrill) return null;

  // Filter top 3 prospectivity zones for drill hole targets
  const drillZones = zones.filter((z) => z.prospectivity_score >= 65);

  return (
    <group>
      {drillZones.map((z) => {
        const x = (z.longitude - 80.0) * 10;
        const posZ = -(z.latitude - 21.0) * 10;

        return (
          <group key={`drill-${z.id}`} position={[x, -1, posZ]}>
            {/* Subsurface Vertical Borehole Cylinder */}
            <mesh position={[0, -3, 0]}>
              <cylinderGeometry args={[0.15, 0.15, 8, 16]} />
              <meshStandardMaterial color="#06b6d4" emissive="#0284c7" emissiveIntensity={0.6} />
            </mesh>

            {/* Drill Head Marker Target */}
            <mesh position={[0, 1, 0]}>
              <octahedronGeometry args={[0.6, 0]} />
              <meshStandardMaterial color="#38bdf8" wireframe emissive="#0284c7" />
            </mesh>

            {/* Drill Target Label */}
            <Html distanceFactor={28} position={[0, 2.2, 0]} center>
              <div className="bg-cyan-950/90 border border-cyan-500/80 text-cyan-200 text-[10px] px-2 py-1 rounded shadow-lg flex items-center gap-1 font-mono uppercase">
                <Target className="w-3 h-3 text-cyan-400 animate-spin" />
                <span>Simulated Drill Shaft #{z.id} (-150m)</span>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
