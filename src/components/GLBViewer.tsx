"use client";
import React, { Suspense, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, OrbitControls, useGLTF, useProgress, Text } from "@react-three/drei";
import { Object3D, Vector3 } from "three";
import clsx from "clsx";

export type ViewerPreset = "front" | "side" | "top";
export type Annotation = { label: string; description: string; position: [number, number, number] };

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 text-brand-900 ring-1 ring-black/5 shadow-lg">
        <span className="inline-block w-3 h-3 rounded-full bg-accent animate-pulse" />
        <span className="text-xs font-medium">Loading {Math.round(progress)}%</span>
      </div>
    </Html>
  );
}

function Model({ src }: { src: string }) {
  const gltf = useGLTF(src, true);
  const scene = (gltf as unknown as { scene: Object3D }).scene;
  return <primitive object={scene} dispose={null} />;
}

function FallbackPrimitive() {
  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#9CA3AF" />
    </mesh>
  );
}

function Annotation3D({ label, description, position }: Annotation) {
  const [hovered, setHovered] = useState(false);
  
  return (
    <group position={position}>
      <Text
        fontSize={0.08}
        color={hovered ? "#F59E0B" : "#FFFFFF"}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.005}
        outlineColor="#000000"
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {label}
      </Text>
      {hovered && (
        <Html distanceFactor={10}>
          <div className="px-3 py-2 rounded-lg bg-black/90 text-white text-xs max-w-[200px] shadow-xl">
            {description}
          </div>
        </Html>
      )}
    </group>
  );
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode; onError?: () => void }, { hasError: boolean }> {
  constructor(props: { children: React.ReactNode; onError?: () => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError?.();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function CameraTweener({ target, duration = 800 }: { target: [number, number, number]; duration?: number }) {
  const { camera } = useThree();
  const start = useRef(new Vector3());
  const end = useMemo(() => new Vector3(target[0], target[1], target[2]), [target]);
  const startTime = useRef<number | null>(null);
  const active = useRef(false);

  React.useEffect(() => {
    // Begin a short tween to the new preset
    start.current.copy(camera.position);
    startTime.current = performance.now();
    active.current = true;
  }, [end.x, end.y, end.z]);

  useFrame(() => {
    if (!active.current || startTime.current == null) return;
    const t = Math.min(1, (performance.now() - startTime.current) / duration);
    // cubic ease-out
    const e = 1 - Math.pow(1 - t, 3);
    camera.position.lerpVectors(start.current, end, e);
    if (t >= 1) {
      active.current = false;
    }
    camera.updateProjectionMatrix();
  });
  return null;
}

export default function GLBViewer({
  src,
  autorotate = false,
  initialPreset = "front",
  title,
  description,
  cameraPresets,
  annotations,
}: {
  src: string;
  autorotate?: boolean;
  initialPreset?: ViewerPreset;
  title?: string;
  description?: string;
  cameraPresets?: Record<ViewerPreset, [number, number, number]>;
  annotations?: Annotation[];
}) {
  const [preset, setPreset] = useState<ViewerPreset>(initialPreset);
  const [failed, setFailed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const defaultPresets: Record<ViewerPreset, [number, number, number]> = {
    front: [0.6, 0.4, 0.6],
    side: [-0.55, 0.4, 0.6],
    top: [0.0, 1.2, 0.0],
  };
  
  const presets = cameraPresets || defaultPresets;

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(() => {
        // Fullscreen failed
      });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-[90vh] sm:h-[92vh] lg:h-[94vh] min-h-[640px] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 ring-2 ring-white/10 shadow-2xl"
    >
      <Canvas shadows camera={{ position: presets[preset], fov: 65 }}>
        <color attach="background" args={["#1e293b"]} />
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} castShadow />
        <directionalLight position={[-10, 5, -5]} intensity={0.5} />
        <Suspense fallback={<Loader />}>
          <ErrorBoundary onError={() => setFailed(true)}>
            {!failed ? <Model src={src} /> : <FallbackPrimitive />}
          </ErrorBoundary>
        </Suspense>
        {annotations?.map((ann, idx) => (
          <Annotation3D key={idx} {...ann} />
        ))}
        <OrbitControls 
          enablePan={true} 
          enableDamping 
          dampingFactor={0.08} 
          autoRotate={autorotate} 
          autoRotateSpeed={0.4}
          minDistance={0.3}
          maxDistance={10}
        />
        <CameraTweener target={presets[preset]} />
      </Canvas>

      {/* Controls */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        {(["front", "side", "top"] as ViewerPreset[]).map((p) => (
          <button
            key={p}
            onClick={() => setPreset(p)}
            className={clsx(
              "px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md transition-all duration-200",
              preset === p 
                ? "bg-accent text-white shadow-lg scale-105" 
                : "bg-white/90 dark:bg-slate-800/90 text-brand-900 dark:text-white hover:scale-105 shadow-md"
            )}
            aria-label={`View ${p}`}
          >
            {p.charAt(0).toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>

      {/* Fullscreen button */}
      <div className="absolute bottom-4 right-4">
        <button
          onClick={toggleFullscreen}
          className="p-2.5 rounded-full backdrop-blur-md bg-white/90 dark:bg-slate-800/90 hover:scale-105 transition-all duration-200 shadow-lg"
          aria-label="Toggle fullscreen"
          title="Fullscreen"
        >
          {isFullscreen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-900 dark:text-white">
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-brand-900 dark:text-white">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          )}
        </button>
      </div>

      {/* Caption */}
      {(title || description) && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 max-w-2xl w-full px-4">
          <div className="backdrop-blur-md bg-white/95 dark:bg-slate-800/95 rounded-2xl shadow-2xl ring-1 ring-black/10 dark:ring-white/10 p-4 sm:p-5">
            {title && (
              <h3 className="text-lg sm:text-xl font-bold text-brand-900 dark:text-white mb-1">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-sm text-muted-700 dark:text-slate-300 leading-relaxed">
                {description}
              </p>
            )}
          </div>
        </div>
      )}
      
      {/* Info label */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="px-3 py-1.5 rounded-full backdrop-blur-md bg-white/90 text-xs font-medium text-slate-900 shadow-md">
          🖱️ Drag to rotate • 🔍 Scroll to zoom • ✋ Right-click to pan
        </div>
      </div>
    </div>
  );
}
