import { Html } from '@react-three/drei';
import { useStore, Zone } from '../../store/useStore';
import { Flame, ShieldAlert } from 'lucide-react';

interface ProspectivityHeatmap3DProps {
  zones: Zone[];
}

export const ProspectivityHeatmap3D = ({ zones }: ProspectivityHeatmap3DProps) => {
  const layers = useStore((state) => state.layers);
  const selectedZone = useStore((state) => state.selectedZone);
  const setSelectedZone = useStore((state) => state.setSelectedZone);

  if (!layers.prospectivity && !layers.risk && !layers.confidence) return null;

  return (
    <group>
      {zones.map((z) => {
        // Map lat/lng to 3D scene space
        const x = (z.longitude - 80.0) * 10;
        const posZ = -(z.latitude - 21.0) * 10;
        const isSelected = selectedZone?.id === z.id;

        // Determine color based on active layer mode
        let activeColor = z.category_color || '#eab308';
        if (layers.risk) {
          activeColor = z.risk_score > 60 ? '#ef4444' : z.risk_score > 35 ? '#f97316' : '#22c55e';
        } else if (layers.confidence) {
          activeColor = z.confidence_score >= 75 ? '#22c55e' : z.confidence_score >= 50 ? '#eab308' : '#ef4444';
        }

        // Height elevation based on prospectivity score
        const heightScale = Math.max(0.5, (z.prospectivity_score / 100) * 4.0);

        return (
          <group key={z.id} position={[x, heightScale / 2, posZ]}>
            {/* Elevated 3D Target Volume */}
            <mesh onClick={() => setSelectedZone(z)}>
              <boxGeometry args={[4.5, heightScale, 4.5]} />
              <meshStandardMaterial
                color={activeColor}
                transparent
                opacity={isSelected ? 0.85 : 0.65}
                roughness={0.2}
                metalness={0.5}
                wireframe={false}
              />
            </mesh>

            {/* Boundary Outline Wireframe */}
            <mesh>
              <boxGeometry args={[4.6, heightScale + 0.1, 4.6]} />
              <meshBasicMaterial color={isSelected ? '#38bdf8' : '#ffffff'} wireframe transparent opacity={0.4} />
            </mesh>

            {/* Interactive Badge Label */}
            <Html distanceFactor={25} position={[0, heightScale / 2 + 1.2, 0]} center>
              <div
                onClick={() => setSelectedZone(z)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg shadow-2xl backdrop-blur-md transition-all border flex items-center gap-2 ${
                  isSelected ? 'bg-amber-950/90 border-amber-400 text-amber-200 ring-2 ring-amber-400 font-bold scale-110' : 'bg-slate-900/85 border-slate-700 text-slate-200 hover:border-amber-500'
                }`}
              >
                {layers.risk ? (
                  <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
                ) : (
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                )}
                <div className="text-xs font-semibold whitespace-nowrap">
                  {z.name} ({z.prospectivity_score})
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
