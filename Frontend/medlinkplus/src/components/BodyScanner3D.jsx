import React, { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Html, Sparkles, Float, ContactShadows, Text } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const HolographicMaterial = ({ selected, hovered }) => {
    return (
        <meshPhysicalMaterial
            color={selected ? "#ff3366" : hovered ? "#00ffff" : "#4299e1"}
            emissive={selected ? "#ff0000" : hovered ? "#00ffff" : "#0044aa"}
            emissiveIntensity={selected || hovered ? 2 : 0.5}
            roughness={0}
            metalness={0.8}
            wireframe={true} // The key "Tech" look
            transparent={true}
            opacity={0.8}
        />
    )
};

const BodyPart = ({ position, args, geometry: GeometryTag, name, onClick, selected, rotation = [0, 0, 0], scale = [1, 1, 1] }) => {
    const mesh = useRef();
    const [hovered, setHover] = useState(false);

    useFrame((state) => {
        if (mesh.current && selected) {
            mesh.current.rotation.y += 0.02;
        }
    });

    return (
        <mesh
            ref={mesh}
            position={position}
            rotation={rotation}
            scale={scale}
            onClick={(e) => {
                e.stopPropagation();
                onClick(name);
            }}
            onPointerOver={(e) => {
                e.stopPropagation();
                setHover(true);
                document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
                setHover(false);
                document.body.style.cursor = 'auto';
            }}
        >
            <GeometryTag args={args} />
            <HolographicMaterial selected={selected} hovered={hovered} />

            {/* Internal "Core" for solid glow */}
            <mesh scale={[0.8, 0.8, 0.8]}>
                <GeometryTag args={args} />
                <meshBasicMaterial color={selected ? "#ff0000" : "#00aaff"} transparent opacity={0.1} />
            </mesh>
        </mesh>
    );
};

const Mannequin = ({ onSelect, selectedPart }) => {
    return (
        <group position={[0, -2, 0]}>
            {/* HEAD */}
            <BodyPart
                position={[0, 3.8, 0]}
                args={[0.5, 1]}
                geometry="icosahedronGeometry"
                name="Head"
                onClick={onSelect}
                selected={selectedPart === 'Head'}
            />

            {/* NECK */}
            <BodyPart
                position={[0, 3.2, 0]}
                args={[0.2, 0.2, 0.4, 8]}
                geometry="cylinderGeometry"
                name="Head"
                onClick={onSelect}
                selected={selectedPart === 'Head'}
            />

            {/* TORSO GROUP */}
            <BodyPart
                position={[0, 2.4, 0]}
                args={[0.7, 0.5, 1.2, 8]}
                geometry="cylinderGeometry"
                name="Chest"
                onClick={onSelect}
                selected={selectedPart === 'Chest'}
            />
            <BodyPart
                position={[0, 1.5, 0]}
                args={[0.5, 0.6, 1.0, 8]}
                geometry="cylinderGeometry"
                name="Stomach"
                onClick={onSelect}
                selected={selectedPart === 'Stomach'}
            />

            {/* ARMS */}
            {/* Left Arm */}
            <BodyPart position={[-0.9, 2.6, 0]} args={[0.3]} geometry="icosahedronGeometry" name="LeftArm" onClick={onSelect} selected={selectedPart === 'LeftArm'} /> {/* Shoulder */}
            <BodyPart position={[-0.9, 1.8, 0]} args={[0.15, 0.12, 1.2, 8]} geometry="cylinderGeometry" name="LeftArm" onClick={onSelect} selected={selectedPart === 'LeftArm'} />
            <BodyPart position={[-0.9, 0.8, 0.2]} args={[0.12, 0.1, 1.2, 8]} rotation={[0.2, 0, 0]} geometry="cylinderGeometry" name="LeftArm" onClick={onSelect} selected={selectedPart === 'LeftArm'} />

            {/* Right Arm */}
            <BodyPart position={[0.9, 2.6, 0]} args={[0.3]} geometry="icosahedronGeometry" name="RightArm" onClick={onSelect} selected={selectedPart === 'RightArm'} /> {/* Shoulder */}
            <BodyPart position={[0.9, 1.8, 0]} args={[0.15, 0.12, 1.2, 8]} geometry="cylinderGeometry" name="RightArm" onClick={onSelect} selected={selectedPart === 'RightArm'} />
            <BodyPart position={[0.9, 0.8, 0.2]} args={[0.12, 0.1, 1.2, 8]} rotation={[0.2, 0, 0]} geometry="cylinderGeometry" name="RightArm" onClick={onSelect} selected={selectedPart === 'RightArm'} />

            {/* LEGS */}
            {/* Hips */}
            <BodyPart position={[0, 0.8, 0]} args={[0.6, 0.6, 0.6, 8]} geometry="cylinderGeometry" name="Legs" onClick={onSelect} selected={selectedPart === 'Legs'} />

            {/* Left Leg */}
            <BodyPart position={[-0.4, -0.2, 0]} args={[0.25, 0.2, 1.4, 8]} geometry="cylinderGeometry" name="LeftLeg" onClick={onSelect} selected={selectedPart === 'LeftLeg'} />
            <BodyPart position={[-0.4, -1.6, 0]} args={[0.18, 0.15, 1.4, 8]} geometry="cylinderGeometry" name="LeftLeg" onClick={onSelect} selected={selectedPart === 'LeftLeg'} />

            {/* Right Leg */}
            <BodyPart position={[0.4, -0.2, 0]} args={[0.25, 0.2, 1.4, 8]} geometry="cylinderGeometry" name="RightLeg" onClick={onSelect} selected={selectedPart === 'RightLeg'} />
            <BodyPart position={[0.4, -1.6, 0]} args={[0.18, 0.15, 1.4, 8]} geometry="cylinderGeometry" name="RightLeg" onClick={onSelect} selected={selectedPart === 'RightLeg'} />
        </group>
    )
}

const SymptomMenu = ({ part, onClose, onScanComplete }) => {
    const [selected, setSelected] = useState([]); // Local selection state

    const symptoms = {
        Head: ["Headache", "Migraine", "Dizziness", "Vision Blur", "Concussion"],
        Chest: ["Chest Pain", "Palpitations", "Shortness of Breath", "Tightness"],
        Stomach: ["Nausea", "Gastritis", "Abdominal Pain", "Bloating"],
        LeftArm: ["Shoulder Pain", "Numbness", "Fracture", "Muscle Strain"],
        RightArm: ["Shoulder Pain", "Numbness", "Fracture", "Muscle Strain"],
        LeftLeg: ["Knee Pain", "Sciatica", "Ankle Sprain", "Varicose Veins"],
        RightLeg: ["Knee Pain", "Sciatica", "Ankle Sprain", "Varicose Veins"],
        Legs: ["Hip Pain", "Mobility Issue"]
    };

    const list = symptoms[part] || ["General Pain", "Review"];

    const toggleSymptom = (sym) => {
        if (selected.includes(sym)) {
            setSelected(selected.filter(s => s !== sym));
        } else {
            setSelected([...selected, sym]);
            toast.success(`${sym} recorded.`);
        }
    };

    const handleScan = () => {
        if (selected.length === 0) {
            toast.error("Please select at least one symptom.");
            return;
        }
        toast.info(`Analyzing ${selected.length} symptoms...`);
        setTimeout(() => {
            toast.success("Analysis Complete: Report Generated.");
            if (onScanComplete) onScanComplete(selected); // Trigger parent update
            onClose();
        }, 1500);
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="absolute top-4 right-4 w-72 bg-slate-900/95 backdrop-blur-xl p-6 rounded-2xl z-50 border border-[#00ffff]/30 shadow-[0_0_30px_rgba(0,255,255,0.2)]"
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-[#00ffff] font-mono tracking-wider">{part.toUpperCase()} SCAN</h3>
                <button
                    onClick={onClose}
                    className="text-white hover:text-red-400 font-bold text-xl w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                >
                    ×
                </button>
            </div>

            <div className="space-y-3">
                <p className="text-xs text-blue-200 uppercase tracking-widest border-b border-blue-500/30 pb-1 mb-2">Detected Anomalies</p>
                {list.map((sym, i) => {
                    const isSelected = selected.includes(sym);
                    return (
                        <motion.button
                            key={sym}
                            whileHover={{ x: 5, backgroundColor: isSelected ? "rgba(0, 255, 136, 0.3)" : "rgba(0, 255, 255, 0.2)" }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => toggleSymptom(sym)}
                            className={`w-full text-left p-3 rounded-lg border flex items-center justify-between group transition-all cursor-pointer ${isSelected
                                ? "bg-[#00ff88]/20 border-[#00ff88] text-[#00ff88] shadow-[0_0_10px_rgba(0,255,136,0.3)]"
                                : "bg-[#00ffff]/5 border-blue-500/20 text-blue-100 hover:border-[#00ffff]/50"
                                }`}
                        >
                            <span>{sym}</span>
                            {isSelected ? (
                                <span className="text-[#00ff88] font-bold">✓</span>
                            ) : (
                                <span className="opacity-0 group-hover:opacity-100 text-[#00ffff] font-bold">→</span>
                            )}
                        </motion.button>
                    );
                })}
            </div>

            <div className="mt-6 pt-4 border-t border-blue-500/30 text-center">
                <button
                    onClick={handleScan}
                    className="bg-[#00ffff] hover:bg-[#00ffff]/80 text-black w-full py-2 rounded-lg font-bold tracking-wide transition-all uppercase text-sm shadow-[0_0_15px_#00ffff]"
                >
                    Initiate Full Scan
                </button>
            </div>
        </motion.div>
    )
}

const BodyScanner3D = ({ onScanComplete }) => {
    const [selectedPart, setSelectedPart] = useState(null);

    return (
        <div className="w-full h-[600px] relative glass-card rounded-2xl overflow-hidden bg-gradient-to-b from-[#0f172a] to-[#002244]">
            {/* ... HUD ... */}
            <div className="absolute top-6 left-6 z-10 pointer-events-none">
                <h2 className="text-[#00ffff] text-2xl font-bold font-mono tracking-widest flex items-center gap-3">
                    <div className="w-3 h-3 bg-[#00ffff] animate-ping rounded-full" />
                    BIO-SCANNER V3.0
                </h2>
                <p className="text-blue-300 font-mono text-xs mt-1 pl-6">STATUS: ACTIVE // WAITING FOR INPUT</p>
            </div>

            {/* Scanner Grid Lines */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                {/* ... scene ... */}
                <fog attach="fog" args={['#002244', 5, 20]} />
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#00ffff" />
                <pointLight position={[-10, -5, -10]} intensity={0.5} color="#ff00ff" />

                <Sparkles count={100} scale={10} size={2} speed={0.5} opacity={0.5} color="#00ffff" />

                <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                    <Mannequin onSelect={setSelectedPart} selectedPart={selectedPart} />
                </Float>

                <ContactShadows opacity={0.5} scale={10} blur={2.5} far={10} resolution={256} color="#000000" />
                <OrbitControls enableZoom={true} minDistance={4} maxDistance={10} enablePan={false} maxPolarAngle={Math.PI / 1.5} />
            </Canvas>

            <AnimatePresence>
                {selectedPart && <SymptomMenu part={selectedPart} onClose={() => setSelectedPart(null)} onScanComplete={onScanComplete} />}
            </AnimatePresence>
        </div>
    );
};

export default BodyScanner3D;
