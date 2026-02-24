import { Canvas } from '@react-three/fiber';
import StarfieldCanvas from '../3d/StarfieldCanvas';

export default function PageWrapper({ children, show3D = true }) {
    return (
        <div className="min-h-screen bg-space-black relative overflow-hidden">
            {/* 3D Background */}
            {show3D && (
                <div className="fixed inset-0 -z-10">
                    <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
                        <StarfieldCanvas />
                    </Canvas>
                </div>
            )}

            {/* Gradient overlay */}
            <div className="fixed inset-0 -z-5 bg-gradient-to-b from-space-black via-transparent to-nebula opacity-60" />

            {/* Content */}
            <div className="relative z-10 pt-24">
                {children}
            </div>
        </div>
    );
}
