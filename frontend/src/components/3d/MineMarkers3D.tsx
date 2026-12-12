import { Html } from '@react-three/drei';
import { useStore, Mine } from '../../store/useStore';
import { Pickaxe } from 'lucide-react';

interface MineMarkers3DProps {
  mines: Mine[];
}

export const MineMarkers3D = ({ mines }: MineMarkers3DProps) => {
  const showMines = useStore((state) => state.layers.mines);
  const selectedMine = useStore((state) => state.selectedMine);
  const setSelectedMine = useStore((state) => state.setSelectedMine);

  if (!showMines) return null;

  return (
    <group>
      {mines.map((m) => {
        // Map geographic lat/lng coordinates into 3D scene space
        const x = (m.longitude - 80.0) * 10;
        const z = -(m.latitude - 21.0) * 10;
        const y = 3.5;

        const isSelected = selectedMine?.id === m.id;

        return (
          <group key={m.id} position={[x, y, z]}>
            {/* 3D Pin Head */}
            <mesh onClick={() => setSelectedMine(m)}>
              <cylinderGeometry args={[0.4, 0.1, 1.5, 16]} />
              <meshStandardMaterial color={isSelected ? '#38bdf8' : '#a855f7'} emissive={isSelected ? '#0284c7' : '#6b21a8'} emissiveIntensity={0.5} />
            </mesh>

            {/* Pulsing Base Ring */}
            <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[0.5, 0.8, 32]} />
              <meshBasicMaterial color={isSelected ? '#38bdf8' : '#c084fc'} side={2} transparent opacity={0.7} />
            </mesh>

            {/* HTML Tooltip on Marker */}
            <Html distanceFactor={25} position={[0, 1.2, 0]} center>
              <div
                onClick={() => setSelectedMine(m)}
                className={`cursor-pointer px-3 py-1.5 rounded-lg shadow-xl backdrop-blur-md transition-all flex items-center gap-2 border ${
                  isSelected ? 'bg-purple-900/90 border-purple-400 text-white ring-2 ring-purple-400' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800/90'
                }`}
              >
                <Pickaxe className="w-3.5 h-3.5 text-purple-400" />
                <div className="text-xs font-semibold whitespace-nowrap">{m.name}</div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
};
