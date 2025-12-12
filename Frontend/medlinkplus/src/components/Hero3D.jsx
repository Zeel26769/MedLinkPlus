import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Environment, Stars } from "@react-three/drei";
import * as THREE from "three";

function DNA(props) {
    const group = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        group.current.rotation.y = t * 0.2;
        group.current.rotation.x = Math.sin(t * 0.1) * 0.1;
    });

    return (
        <group ref={group} {...props}>
            {Array.from({ length: 20 }).map((_, i) => (
                <group key={i} position={[0, (i - 10) * 0.5, 0]} rotation={[0, i * 0.5, 0]}>
                    <mesh position={[1, 0, 0]}>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshPhysicalMaterial color="#1c7856" roughness={0.2} metalness={0.8} />
                    </mesh>
                    <mesh position={[-1, 0, 0]}>
                        <sphereGeometry args={[0.15, 16, 16]} />
                        <meshPhysicalMaterial color="#2563eb" roughness={0.2} metalness={0.8} />
                    </mesh>
                    <mesh rotation={[0, 0, Math.PI / 2]}>
                        <cylinderGeometry args={[0.02, 0.02, 2, 8]} />
                        <meshStandardMaterial color="#cbd5e1" opacity={0.3} transparent />
                    </mesh>
                </group>
            ))}
        </group>
    );
}

function FloatingParticles() {
    const points = useRef();

    useFrame((state) => {
        if (points.current) {
            points.current.rotation.y += 0.001;
            points.current.rotation.x += 0.001;
        }
    });

    return (
        <points ref={points}>
            <sphereGeometry args={[10, 64, 64]} />
            <pointsMaterial size={0.05} color="#1c7856" opacity={0.4} transparent sizeAttenuation />
        </points>
    )
}

function Hero3D() {
    return (
        <div className="w-full h-[500px] lg:h-[600px] relative">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 10]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <spotLight position={[-10, -10, -10]} intensity={0.5} />

                <Float speed={2} rotationIntensity={1} floatIntensity={1}>
                    <DNA scale={1.5} />
                </Float>

                <FloatingParticles />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <Environment preset="city" />
            </Canvas>
            <div className="absolute bottom-4 right-4 text-xs text-gray-400 opacity-50">
                Interactive 3D Experience
            </div>
        </div>
    );
}

export default Hero3D;
